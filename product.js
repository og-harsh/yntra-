// ==========================================
// 0. INITIALIZATION & SETUP
// ==========================================
gsap.registerPlugin(ScrollTrigger);

// Global variables
let activeBlasts = [];
let mapCanvas, mapCtx;
let mapAnimationId;
let currentOpenCategory = "";

// Neural Network Data
const opsData = {
  locations: [
    { name: "TOKYO", x: 0.85, y: 0.38 },
    { name: "NEW YORK", x: 0.28, y: 0.35 },
    { name: "LONDON", x: 0.48, y: 0.28 },
    { name: "MUMBAI", x: 0.68, y: 0.45 },
    { name: "BERLIN", x: 0.52, y: 0.26 },
    { name: "SYDNEY", x: 0.9, y: 0.75 },
    { name: "DUBAI", x: 0.62, y: 0.42 },
    { name: "CALIFORNIA", x: 0.15, y: 0.38 },
  ],
  products: [
    "ALIENWARE M18",
    "MACBOOK PRO",
    "RTX 4090",
    "PS5 PRO",
    "NEURAL LINK",
    "DRONE X1",
  ],
};

window.addEventListener("load", () => {
  init();
});

function init() {
  renderHero();
  renderLatestDrops();
  startHeroAnimation();
  initCart();
  renderArsenal(); // Now smart: Handles Desktop vs Mobile differently
  initPS5Promo();
  activatePS5Engine();
  initNeuralNetwork();
  initIdentitySystem();
  startCountdown(); // PS5 Timer
}

// ==========================================
// 1. DATA CONFIGURATION
// ==========================================
const heroSlides = [
  {
    img: "assets/images/laptop.png",
    title: "HYPER LAPTOP",
    sub: "Processing Power: Unlimited",
  },
  {
    img: "assets/images/watch.png",
    title: "CHRONO SYNC",
    sub: "Time: Relative",
  },
  {
    img: "assets/images/headset.png",
    title: "SONIC VOID",
    sub: "Noise: Cancelled",
  },
  {
    img: "assets/images/iphone.png",
    title: "TITAN PHONE",
    sub: "Connectivity: 5G",
  },
];

const latestDrops = [
  // 1. Samsung Galaxy S26 Ultra (Future Concept)
  {
    id: 101,
    name: "Galaxy S26 Ultra",
    category: "FUTURE_TECH",
    price: "₹1,55,000",
    image: "assets/images/latestdrop/s26.jpg",
    description: "6G Connectivity, Holographic Display, Snapdragon 9 Gen 1.",
    // Maine yahan ek futuristic phone concept video link lagaya hai
    video: "assets/video/samsung.mp4",
  },

  // 2. Huawei Mate XT (Tri-Fold Beast)
  {
    id: 102,
    name: "Huawei Mate XT",
    category: "FOLDABLE",
    price: "₹2,40,000",
    image:
      "assets/images/latestdrop/Huawei Mate XT_ The First Trifold Phone.jpg",
    description:
      "World's First Tri-Fold. 10.2-inch Cinematic Theatre in Pocket.",
  },

  // 3. Apple Vision Pro (Spatial Computer)
  {
    id: 103,
    name: "Apple Vision Pro",
    category: "SPATIAL",
    price: "₹2,89,900",
    image: "assets/images/latestdrop/vision.jpg",
    description: "Infinite Canvas, 4K Micro-OLED, Eye & Hand Tracking.",
  },

  // 4. Apple iLens AR (Mic + Dual Cam Concept)
  {
    id: 104,
    name: "Apple iLens AR",
    category: "WEARABLE",
    price: "₹49,900",
    image: "assets/images/latestdrop/download (11).jpg",
    description: "Dual 3D Cameras, Beamforming Mics, Retina Projection.",
  },

  // 5. NVIDIA RTX 5090 (Upcoming GPU King)
  {
    id: 105,
    name: "NVIDIA RTX 5090",
    category: "HARDWARE",
    price: "₹1,95,000",
    image: "assets/images/latestdrop/5090.jpg",
    description: "Blackwell Architecture. 32GB GDDR7. AI Rendering Monster.",
  },
  // 6. PlayStation 5 Pro (30th Anniversary Edition)
  {
    id: 106,
    name: "PS5 Pro Limited",
    category: "GAMING",
    price: "₹69,990",
    image: "assets/images/latestdrop/ps5.jpg",
    description: "Classic Grey Design, PSSR Upscaling, 2TB SSD.",
  },
];

const arsenalCategories = [
  {
    id: "laptops",
    name: "Laptops",
    img: "assets/images/system-core/Lenovo.jpg",
    sub: "High Performance",
  },
  {
    id: "phones",
    name: "Phones",
    img: "assets/images/system-core/iphone 14 acessories.jpg",
    sub: "5G Interface",
  },
  {
    id: "audio",
    name: "Audio",
    img: "assets/images/system-core/JBL Flip 6 - Fırat Tüzünkan.jpg",
    sub: "Immersive Sound",
  },
  {
    id: "wearables",
    name: "SmartWatch",
    img: "assets/images/system-core/Rose Gold Aluminum Case Apple Watch Series 10 [GPS 42mm case].jpg",
    sub: "Telemetry Tracking",
  },
  {
    id: "accessories",
    name: "Keyboards",
    img: "assets/images/system-core/keyboard2.jpg",
    sub: "Input Modules",
  },
  {
    id: "drones",
    name: "Headsets",
    img: "assets/images/system-core/D MOOSTER® _ RED HEAD - Eric Cheng.jpg",
    sub: "Surveillance Units",
  },
];

const productsDB = {
  laptops: [
    {
      id: "lap-1",
      name: "MacBook Pro 16 M3 Max",
      price: "₹3,49,900",
      desc: "Space Black, 128GB RAM",
      img: "assets/images/laptops/1.jpg",
    },
    {
      id: "lap-2",
      name: "ASUS ROG Zephyrus G14",
      price: "₹1,89,990",
      desc: "OLED Display, Ryzen AI",
      img: "assets/images/laptops/2.jpg",
    },
    {
      id: "lap-3",
      name: "Alienware x16 R2",
      price: "₹2,99,990",
      desc: "Lunar Silver, RTX 4080",
      img: "assets/images/laptops/3.jpg",
    },
    {
      id: "lap-4",
      name: "Razer Blade 16",
      price: "₹3,29,999",
      desc: "OLED Dual-Mode Display",
      img: "assets/images/laptops/4.jpg",
    },
    {
      id: "lap-5",
      name: "MSI Titan 18 HX",
      price: "₹4,99,990",
      desc: "The Beast, i9-14900HX",
      img: "assets/images/laptops/5.jpg",
    },
    {
      id: "lap-6",
      name: "Lenovo Legion 9i",
      price: "₹3,75,000",
      desc: "Liquid Cooled / Carbon Fiber",
      img: "assets/images/laptops/6.jpg",
    },
    {
      id: "lap-7",
      name: "Dell XPS 16",
      price: "₹2,65,500",
      desc: "InfinityEdge, RTX 4070",
      img: "assets/images/laptops/7.jpg",
    },
    {
      id: "lap-8",
      name: "HP Omen Transcend 14",
      price: "₹1,45,999",
      desc: "Compact Gaming, Ultra-Light",
      img: "assets/images/laptops/8.jpg",
    },
    {
      id: "lap-9",
      name: "ASUS ROG Strix Scar 18",
      price: "₹3,59,990",
      desc: "Nebula HDR, RTX 4090",
      img: "assets/images/laptops/9.jpg",
    },
    {
      id: "lap-10",
      name: "Samsung Galaxy Book4 Ultra",
      price: "₹2,39,990",
      desc: "AMOLED 2X, AI Integration",
      img: "assets/images/laptops/10.jpg",
    },
    {
      id: "lap-11",
      name: "Microsoft Surface Laptop Studio 2",
      price: "₹2,49,999",
      desc: "Dynamic Woven Hinge",
      img: "assets/images/laptops/11.jpg",
    },
    {
      id: "lap-12",
      name: "MSI Raider GE78 HX",
      price: "₹2,85,000",
      desc: "Mystic Light Matrix",
      img: "assets/images/laptops/12.jpg",
    },
    {
      id: "lap-13",
      name: "Acer Predator Helios 18",
      price: "₹2,29,990",
      desc: "Mini-LED, MagKey 3.0",
      img: "assets/images/laptops/13.jpg",
    },
    {
      id: "lap-14",
      name: "Gigabyte Aorus 17X",
      price: "₹2,75,000",
      desc: "WINDFORCE Infinity",
      img: "assets/images/laptops/14.jpg",
    },
    {
      id: "lap-15",
      name: "Framework Laptop 16",
      price: "₹1,95,000",
      desc: "Fully Modular Architecture",
      img: "assets/images/laptops/15.jpg",
    },
    {
      id: "lap-16",
      name: "LG Gram Pro 17",
      price: "₹1,65,000",
      desc: "Super Lightweight Design",
      img: "assets/images/laptops/16.jpg",
    },
    {
      id: "lap-17",
      name: "Razer Blade 14",
      price: "₹2,15,990",
      desc: "Mercury White Edition ",
      img: "assets/images/laptops/17.jpg",
    },
    {
      id: "lap-18",
      name: "ASUS Zenbook Duo",
      price: "₹1,59,990",
      desc: "Dual OLED Touchscreens",
      img: "assets/images/laptops/18.jpg",
    },
    {
      id: "lap-19",
      name: "Alienware m18 R2",
      price: "₹3,99,990",
      desc: "18-inch Powerhouse",
      img: "assets/images/laptops/19.jpg",
    },
    {
      id: "lap-20",
      name: "Lenovo ThinkPad X1 Carbon",
      price: "₹1,85,500",
      desc: "Carbon Fiber, Gen 12",
      img: "assets/images/laptops/20.jpg",
    },
    {
      id: "lap-21",
      name: "HP Spectre x360 16",
      price: "₹1,79,999",
      desc: "2-in-1 Convertible",
      img: "assets/images/laptops/21.jpg",
    },
    {
      id: "lap-22",
      name: "MSI Stealth 16 AI Studio",
      price: "₹1,99,990",
      desc: "Mg-Al Alloy Chassis",
      img: "assets/images/laptops/22.jpg",
    },
    {
      id: "lap-23",
      name: "ASUS ROG Flow Z13",
      price: "₹1,69,990",
      desc: "Tablet Gaming Hybrid",
      img: "assets/images/laptops/23.jpg",
    },
    {
      id: "lap-24",
      name: "ASUS ROG Flow X16",
      price: "₹2,09,990",
      desc: "Convertible Gaming",
      img: "assets/images/laptops/24.jpg",
    },
    {
      id: "lap-25",
      name: "Corsair Voyager a1600",
      price: "₹2,25,000",
      desc: "Stream Deck Integration",
      img: "assets/images/laptops/25.jpg",
    },
    {
      id: "lap-26",
      name: "Dell Precision 5680",
      price: "₹3,15,000",
      desc: "Mobile Workstation",
      img: "assets/images/laptops/26.jpg",
    },
    {
      id: "lap-27",
      name: "HP Dragonfly G4",
      price: "₹1,95,000",
      desc: "Business Elite",
      img: "assets/images/laptops/27.jpg",
    },
    {
      id: "lap-28",
      name: "Lenovo Yoga Book 9i",
      price: "₹1,99,990",
      desc: "Dual OLED Waterfall",
      img: "assets/images/laptops/28.jpg",
    },
    {
      id: "lap-29",
      name: "Acer Swift X 14",
      price: "₹1,29,990",
      desc: "Creator Focused",
      img: "assets/images/laptops/29.jpg",
    },
    {
      id: "lap-30",
      name: "MSI Cyborg 15",
      price: "₹99,990",
      desc: "Translucent Chassis",
      img: "assets/images/laptops/30.jpg",
    },
    {
      id: "lap-31",
      name: "Razer Blade 18",
      price: "₹4,19,990",
      desc: "Desktop Replacement",
      img: "assets/images/laptops/31.jpg",
    },
    {
      id: "lap-32",
      name: "Origin PC EON17-X",
      price: "₹3,85,000",
      desc: "Custom Built Beast",
      img: "assets/images/laptops/32.jpg",
    },
  ],
  phones: [
    {
      id: "phone-1",
      name: "Samsung Galaxy Z Fold 6",
      price: "₹1,64,999",
      desc: "Premium Foldable, Snapdragon 8 Gen 3",
      img: "assets/images/phones/1.jpg",
    },
    {
      id: "phone-2",
      name: "Samsung Galaxy Z Flip 6",
      price: "₹1,09,999",
      desc: "Compact Foldable, Enhanced Cover Screen",
      img: "assets/images/phones/2.jpg",
    },
    {
      id: "phone-3",
      name: "Samsung Galaxy S25 Plus",
      price: "₹94,999",
      desc: "Galaxy AI, 120Hz AMOLED",
      img: "assets/images/phones/3.jpg",
    },
    {
      id: "phone-4",
      name: "Samsung Galaxy S25",
      price: "₹79,999",
      desc: "Compact Flagship, Dynamic AMOLED",
      img: "assets/images/phones/4.jpg",
    },
    {
      id: "phone-5",
      name: "Apple iPhone 16 Pro",
      price: "₹1,34,900",
      desc: "A18 Pro Chip, Titanium Build",
      img: "assets/images/phones/5.jpg",
    },
    {
      id: "phone-6",
      name: "Apple iPhone 16 Plus",
      price: "₹89,900",
      desc: "Super Retina XDR, Advanced Dual Camera",
      img: "assets/images/phones/6.jpg",
    },
    {
      id: "phone-7",
      name: "Apple iPhone 16",
      price: "₹79,900",
      desc: "A18 Bionic, Dynamic Island",
      img: "assets/images/phones/7.jpg",
    },
    {
      id: "phone-8",
      name: "Google Pixel 9 Pro XL",
      price: "₹1,24,999",
      desc: "Tensor G4, Advanced Gemini AI",
      img: "assets/images/phones/8.jpg",
    },
    {
      id: "phone-9",
      name: "Google Pixel 9",
      price: "₹79,999",
      desc: "Google AI, Incredible Camera",
      img: "assets/images/phones/9.jpg",
    },
    {
      id: "phone-10",
      name: "Google Pixel 9 Pro Fold",
      price: "₹1,74,999",
      desc: "Immersive Foldable Screen",
      img: "assets/images/phones/10.jpg",
    },
    {
      id: "phone-11",
      name: "OnePlus 13R",
      price: "₹39,999",
      desc: "Flagship Killer, Fast Charging",
      img: "assets/images/phones/11.jpg",
    },
    {
      id: "phone-12",
      name: "OnePlus Open",
      price: "₹1,39,999",
      desc: "Lightweight Foldable Design",
      img: "assets/images/phones/12.jpg",
    },
    {
      id: "phone-13",
      name: "Xiaomi 15",
      price: "₹69,999",
      desc: "Snapdragon 8 Elite, Leica Optics",
      img: "assets/images/phones/13.jpg",
    },
    {
      id: "phone-14",
      name: "Xiaomi 15 Ultra",
      price: "₹1,19,999",
      desc: "Ultimate Leica Camera System",
      img: "assets/images/phones/14.jpg",
    },
    {
      id: "phone-15",
      name: "Vivo X200 Pro",
      price: "₹89,999",
      desc: "ZEISS Telephoto, Dimensity 9400",
      img: "assets/images/phones/15.jpg",
    },
    {
      id: "phone-16",
      name: "Vivo X200",
      price: "₹64,999",
      desc: "Flagship Performance, Premium Design",
      img: "assets/images/phones/16.jpg",
    },
    {
      id: "phone-17",
      name: "Oppo Find X8 Pro",
      price: "₹99,999",
      desc: "Hasselblad Camera, Micro-Quad Curved",
      img: "assets/images/phones/17.jpg",
    },
    {
      id: "phone-18",
      name: "Oppo Find X8",
      price: "₹69,999",
      desc: "Slim Design, Powerful Imaging",
      img: "assets/images/phones/18.jpg",
    },
    {
      id: "phone-19",
      name: "Realme GT 7 Pro",
      price: "₹59,999",
      desc: "Extreme Performance, Next-Gen Cooling",
      img: "assets/images/phones/19.jpg",
    },
    {
      id: "phone-20",
      name: "Motorola Edge 50 Ultra",
      price: "₹89,999",
      desc: "Wood Back Design, AI Cameras",
      img: "assets/images/phones/20.jpg",
    },
    {
      id: "phone-21",
      name: "Motorola Edge 50 Pro",
      price: "₹35,999",
      desc: "Curved pOLED, Pantone Validated",
      img: "assets/images/phones/21.jpg",
    },
    {
      id: "phone-22",
      name: "Motorola Razr 50 Ultra",
      price: "₹99,999",
      desc: "Massive Cover Display, Flip Design",
      img: "assets/images/phones/22.jpg",
    },
    {
      id: "phone-23",
      name: "Asus ROG Phone 9 Pro",
      price: "₹1,19,999",
      desc: "Ultimate Gaming Phone, 165Hz",
      img: "assets/images/phones/23.jpg",
    },
    {
      id: "phone-24",
      name: "Asus ROG Phone 9",
      price: "₹94,999",
      desc: "Hardcore Gaming Performance",
      img: "assets/images/phones/24.jpg",
    },
    {
      id: "phone-25",
      name: "Asus Zenfone 11 Ultra",
      price: "₹89,999",
      desc: "Flagship Specs, Gimbal Stabilizer",
      img: "assets/images/phones/25.jpg",
    },
    {
      id: "phone-26",
      name: "Sony Xperia 1 VI",
      price: "₹1,39,999",
      desc: "True Optical Zoom, 4K Display",
      img: "assets/images/phones/26.jpg",
    },
    {
      id: "phone-27",
      name: "Sony Xperia 10 VI",
      price: "₹34,999",
      desc: "Lightweight, Outstanding Battery",
      img: "assets/images/phones/27.jpg",
    },
    {
      id: "phone-28",
      name: "Honor Magic 7 Pro",
      price: "₹1,09,999",
      desc: "Falcon Camera System, MagicOS",
      img: "assets/images/phones/28.jpg",
    },
    {
      id: "phone-29",
      name: "Honor Magic V3",
      price: "₹1,49,999",
      desc: "Ultra-Thin Foldable, Durable",
      img: "assets/images/phones/29.jpg",
    },
    {
      id: "phone-30",
      name: "Huawei Mate 70 Pro",
      price: "₹1,14,999",
      desc: "HarmonyOS, Satellite Connectivity",
      img: "assets/images/phones/30.jpg",
    },
    {
      id: "phone-31",
      name: "Huawei Pura 70 Ultra",
      price: "₹1,29,999",
      desc: "Retractable Camera Lens",
      img: "assets/images/phones/31.jpg",
    },
    {
      id: "phone-32",
      name: "Nothing Phone 3",
      price: "₹45,999",
      desc: "Glyph Interface, Minimalist UI",
      img: "assets/images/phones/32.jpg",
    },
    {
      id: "phone-33",
      name: "Nothing Phone 2a Plus",
      price: "₹29,999",
      desc: "Unique Design, Balanced Specs",
      img: "assets/images/phones/33.jpg",
    },
  ],
  audio: [
    {
      id: "speaker-1",
      name: "JBL Charge 5",
      price: "₹14,999",
      desc: "Portable Waterproof, Deep Bass",
      img: "assets/images/speakers/1.jpg",
    },
    {
      id: "speaker-2",
      name: "JBL Flip 6",
      price: "₹11,999",
      desc: "Compact Bluetooth, IP67 Rating",
      img: "assets/images/speakers/2.jpg",
    },
    {
      id: "speaker-3",
      name: "Sony SRS-XB13",
      price: "₹3,990",
      desc: "Extra Bass, Ultra Portable",
      img: "assets/images/speakers/3.jpg",
    },
    {
      id: "speaker-4",
      name: "Ultimate Ears BOOM 3",
      price: "₹12,995",
      desc: "360° Sound, Magic Button",
      img: "assets/images/speakers/4.jpg",
    },
    {
      id: "speaker-5",
      name: "Marshall Emberton II",
      price: "₹17,999",
      desc: "Iconic Vintage Design, 30+ Hrs Playtime",
      img: "assets/images/speakers/5.jpg",
    },
    {
      id: "speaker-6",
      name: "Bose SoundLink Flex",
      price: "₹15,900",
      desc: "Crisp Audio, Rugged Build",
      img: "assets/images/speakers/6.jpg",
    },
    {
      id: "speaker-7",
      name: "Anker Soundcore Motion+",
      price: "₹8,499",
      desc: "Hi-Res Audio, 30W Output",
      img: "assets/images/speakers/7.jpg",
    },
    {
      id: "speaker-8",
      name: "boAt Stone 1200",
      price: "₹3,499",
      desc: "14W RGB, Budget Friendly",
      img: "assets/images/speakers/8.jpg",
    },
    {
      id: "speaker-9",
      name: "JBL Clip 4",
      price: "₹4,499",
      desc: "Built-in Carabiner, Punchy Audio",
      img: "assets/images/speakers/9.jpg",
    },
    {
      id: "speaker-10",
      name: "Sony ULT FIELD 1",
      price: "₹10,990",
      desc: "Powerful Bass, Strap Included",
      img: "assets/images/speakers/10.jpg",
    },
    {
      id: "speaker-11",
      name: "Amazon Echo Dot (5th Gen)",
      price: "₹5,499",
      desc: "Smart Speaker with Alexa",
      img: "assets/images/speakers/11.jpg",
    },
    {
      id: "speaker-12",
      name: "Amazon Echo Studio",
      price: "₹22,999",
      desc: "High-Fidelity Smart Audio, Dolby Atmos",
      img: "assets/images/speakers/12.jpg",
    },
    {
      id: "speaker-13",
      name: "Google Nest Audio",
      price: "₹7,999",
      desc: "Room-filling Sound, Google Assistant",
      img: "assets/images/speakers/13.jpg",
    },
    {
      id: "speaker-14",
      name: "Google Nest Mini",
      price: "₹3,499",
      desc: "Compact Smart Home Assistant",
      img: "assets/images/speakers/14.jpg",
    },
    {
      id: "speaker-15",
      name: "Apple HomePod (2nd Gen)",
      price: "₹32,900",
      desc: "Premium Sound, Siri Built-in",
      img: "assets/images/speakers/15.jpg",
    },
    {
      id: "speaker-16",
      name: "Apple HomePod mini",
      price: "₹10,900",
      desc: "360-degree Audio, Smart Home Hub",
      img: "assets/images/speakers/16.jpg",
    },
    {
      id: "speaker-17",
      name: "Sonos Era 100",
      price: "₹29,999",
      desc: "Next-Gen Acoustics, Seamless Connectivity",
      img: "assets/images/speakers/17.jpg",
    },
    {
      id: "speaker-18",
      name: "Xiaomi Smart Speaker (IR Control)",
      price: "₹4,999",
      desc: "Built-in IR Blaster, Google Assistant",
      img: "assets/images/speakers/18.jpg",
    },
    {
      id: "speaker-19",
      name: "Sony HT-A7000 Dolby Atmos Soundbar",
      price: "₹1,29,990",
      desc: "7.1.2ch Surround, 360 Spatial Sound",
      img: "assets/images/speakers/19.jpg",
    },
    {
      id: "speaker-20",
      name: "JBL Bar 9.1 True Wireless Surround",
      price: "₹84,999",
      desc: "Detachable Speakers, Dolby Atmos",
      img: "assets/images/speakers/20.jpg",
    },
    {
      id: "speaker-21",
      name: "Bose Smart Soundbar 900",
      price: "₹1,04,900",
      desc: "Cinematic Audio, Voice Control",
      img: "assets/images/speakers/21.jpg",
    },
    {
      id: "speaker-22",
      name: "Samsung HW-Q990C",
      price: "₹99,990",
      desc: "11.1.4ch Setup, Q-Symphony",
      img: "assets/images/speakers/22.jpg",
    },
    {
      id: "speaker-23",
      name: "Sonos Arc",
      price: "₹89,999",
      desc: "Premium Smart Soundbar for TV",
      img: "assets/images/speakers/23.jpg",
    },
    {
      id: "speaker-24",
      name: "Sennheiser AMBEO Soundbar Max",
      price: "₹2,49,990",
      desc: "Ultimate 3D Audio Experience",
      img: "assets/images/speakers/24.jpg",
    },
    {
      id: "speaker-25",
      name: "LG S95QR 9.1.5ch Soundbar",
      price: "₹1,09,990",
      desc: "Up-firing Rear Speakers, Meridian Audio",
      img: "assets/images/speakers/25.jpg",
    },
    {
      id: "speaker-26",
      name: "Yamaha YAS-209",
      price: "₹29,990",
      desc: "Wireless Subwoofer, Alexa Built-in",
      img: "assets/images/speakers/26.jpg",
    },
    {
      id: "speaker-27",
      name: "Zebronics Juke Bar 9500 Pro",
      price: "₹14,999",
      desc: "5.1 Dolby Audio, Affordable Setup",
      img: "assets/images/speakers/27.jpg",
    },
    {
      id: "speaker-28",
      name: "JBL PartyBox 310",
      price: "₹45,999",
      desc: "Huge Sound, Dynamic Light Show",
      img: "assets/images/speakers/28.jpg",
    },
    {
      id: "speaker-29",
      name: "JBL PartyBox Encore Essential",
      price: "₹24,999",
      desc: "100W Sound, Portable Party",
      img: "assets/images/speakers/29.jpg",
    },
    {
      id: "speaker-30",
      name: "Sony SRS-XV900",
      price: "₹79,990",
      desc: "Omnidirectional Party Sound, TV Booster",
      img: "assets/images/speakers/30.jpg",
    },
    {
      id: "speaker-31",
      name: "LG XBOOM RNC9",
      price: "₹34,990",
      desc: "Super Bass Boost, Karaoke Creator",
      img: "assets/images/speakers/31.jpg",
    },
    {
      id: "speaker-32",
      name: "Harman Kardon Aura Studio 3",
      price: "₹25,999",
      desc: "Transparent Dome, 360° Ambient Light",
      img: "assets/images/speakers/32.jpg",
    },
    {
      id: "speaker-33",
      name: "Harman Kardon Onyx Studio 8",
      price: "₹21,999",
      desc: "Elegant Design, Self-Tuning",
      img: "assets/images/speakers/33.jpg",
    },
    {
      id: "speaker-34",
      name: "Bang & Olufsen Beolit 20",
      price: "₹54,999",
      desc: "Premium Materials, Qi Wireless Charging",
      img: "assets/images/speakers/34.jpg",
    },
    {
      id: "speaker-35",
      name: "Bang & Olufsen Beosound A9",
      price: "₹3,49,999",
      desc: "Iconic Furniture Design, Powerful Audio",
      img: "assets/images/speakers/35.jpg",
    },
    {
      id: "speaker-36",
      name: "Marshall Stanmore III",
      price: "₹37,999",
      desc: "Legendary Sound, Wider Soundstage",
      img: "assets/images/speakers/36.jpg",
    },
    {
      id: "speaker-37",
      name: "Bowers & Wilkins Zeppelin",
      price: "₹74,900",
      desc: "High-Resolution Wireless Audio",
      img: "assets/images/speakers/37.jpg",
    },
    {
      id: "speaker-38",
      name: "Logitech G560 PC Gaming Speakers",
      price: "₹19,995",
      desc: "LIGHTSYNC RGB, DTS:X Surround",
      img: "assets/images/speakers/38.jpg",
    },
    {
      id: "speaker-39",
      name: "Razer Leviathan V2 X",
      price: "₹11,999",
      desc: "Compact PC Soundbar, Chroma RGB",
      img: "assets/images/speakers/39.jpg",
    },
    {
      id: "speaker-40",
      name: "Creative Pebble V3",
      price: "₹4,499",
      desc: "Minimalist USB-C Desktop Speakers",
      img: "assets/images/speakers/40.jpg",
    },
    {
      id: "speaker-41",
      name: "Edifier R1280T Powered Bookshelf",
      price: "₹10,990",
      desc: "Classic Wood Finish, Studio Sound",
      img: "assets/images/speakers/41.jpg",
    },
    {
      id: "speaker-42",
      name: "SteelSeries Arena 7",
      price: "₹28,999",
      desc: "2.1 Gaming Speaker System, Reactive RGB",
      img: "assets/images/speakers/42.jpg",
    },
  ],
  wearables: [
    {
      id: "wearable-1",
      name: "Apple Watch Ultra 2",
      price: "₹89,900",
      desc: "Rugged Titanium, Brightest Display",
      img: "assets/images/wearables/1.jpg",
    },
    {
      id: "wearable-2",
      name: "Apple Watch Series 9",
      price: "₹41,900",
      desc: "S9 Chip, Double Tap Gesture",
      img: "assets/images/wearables/2.jpg",
    },
    {
      id: "wearable-3",
      name: "Apple Watch SE (2nd Gen)",
      price: "₹29,900",
      desc: "Essential Fitness & Health Tracking",
      img: "assets/images/wearables/3.jpg",
    },
    {
      id: "wearable-4",
      name: "Samsung Galaxy Watch 6 Classic",
      price: "₹36,999",
      desc: "Rotating Bezel, Premium Stainless Steel",
      img: "assets/images/wearables/4.jpg",
    },
    {
      id: "wearable-5",
      name: "Samsung Galaxy Watch 6",
      price: "₹29,999",
      desc: "Advanced Sleep Coaching, Slim Design",
      img: "assets/images/wearables/5.jpg",
    },
    {
      id: "wearable-6",
      name: "Samsung Galaxy Watch 5 Pro",
      price: "₹39,999",
      desc: "Titanium Body, Route Workout Tracking",
      img: "assets/images/wearables/6.jpg",
    },
    {
      id: "wearable-7",
      name: "Google Pixel Watch 2",
      price: "₹39,900",
      desc: "Fitbit Health Integration, Sleek Circular Dial",
      img: "assets/images/wearables/7.jpg",
    },
    {
      id: "wearable-8",
      name: "OnePlus Watch 2",
      price: "₹24,999",
      desc: "Dual-Engine Architecture, 100hr Battery",
      img: "assets/images/wearables/8.jpg",
    },
    {
      id: "wearable-9",
      name: "Tag Heuer Connected Calibre E4",
      price: "₹1,50,000",
      desc: "Luxury Smartwatch, Titanium Finish",
      img: "assets/images/wearables/9.jpg",
    },
    {
      id: "wearable-10",
      name: "Fossil Gen 6 Smartwatch",
      price: "₹24,995",
      desc: "Classic Aesthetic, Faster Charging",
      img: "assets/images/wearables/10.jpg",
    },
    {
      id: "wearable-11",
      name: "Michael Kors Access Gen 6",
      price: "₹25,995",
      desc: "Designer Smartwatch, Elegant Build",
      img: "assets/images/wearables/11.jpg",
    },
    {
      id: "wearable-12",
      name: "Garmin Fenix 7X Pro",
      price: "₹98,990",
      desc: "Solar Charging, Built-in LED Flashlight",
      img: "assets/images/wearables/12.jpg",
    },
    {
      id: "wearable-13",
      name: "Garmin Epix Pro (Gen 2)",
      price: "₹1,11,990",
      desc: "Stunning AMOLED, Ultimate Multisport",
      img: "assets/images/wearables/13.jpg",
    },
    {
      id: "wearable-14",
      name: "Garmin Forerunner 965",
      price: "₹67,490",
      desc: "Premium Running Watch, Training Readiness",
      img: "assets/images/wearables/14.jpg",
    },
    {
      id: "wearable-15",
      name: "Garmin Venu 3",
      price: "₹42,990",
      desc: "Advanced Health Monitoring, Voice Control",
      img: "assets/images/wearables/15.jpg",
    },
    {
      id: "wearable-16",
      name: "Coros Vertix 2",
      price: "₹65,999",
      desc: "Extreme Durability, Dual-Frequency GPS",
      img: "assets/images/wearables/16.jpg",
    },
    {
      id: "wearable-17",
      name: "Polar Vantage V3",
      price: "₹59,990",
      desc: "Biosensing Tech, Offline Maps",
      img: "assets/images/wearables/17.jpg",
    },
    {
      id: "wearable-18",
      name: "Nothing CMF Watch Pro",
      price: "₹4,499",
      desc: "Minimalist Design, Massive AMOLED",
      img: "assets/images/wearables/18.jpg",
    },
    {
      id: "wearable-19",
      name: "Amazfit GTR 4",
      price: "₹16,999",
      desc: "Dual-band GPS, 14-day Battery",
      img: "assets/images/wearables/19.jpg",
    },
    {
      id: "wearable-20",
      name: "Amazfit T-Rex Ultra",
      price: "₹43,999",
      desc: "Military-Grade Ruggedness, Mud-proof",
      img: "assets/images/wearables/20.jpg",
    },
    {
      id: "wearable-21",
      name: "Amazfit Falcon",
      price: "₹49,999",
      desc: "Titanium Unibody, AI Training Guide",
      img: "assets/images/wearables/21.jpg",
    },
    {
      id: "wearable-22",
      name: "boAt Lunar Orb",
      price: "₹2,199",
      desc: "Affordable Circular Dial, Bluetooth Calling",
      img: "assets/images/wearables/22.jpg",
    },
    {
      id: "wearable-23",
      name: "Noise ColorFit Pro 4",
      price: "₹2,999",
      desc: "Digital Crown, 60Hz Refresh Rate",
      img: "assets/images/wearables/23.jpg",
    },
    {
      id: "wearable-24",
      name: "Fire-Boltt Invincible Plus",
      price: "₹3,999",
      desc: "TWS Connection, 4GB Storage",
      img: "assets/images/wearables/24.jpg",
    },
    {
      id: "wearable-25",
      name: "Titan Smart 3",
      price: "₹5,995",
      desc: "Premium Finish, 100+ Sports Modes",
      img: "assets/images/wearables/25.jpg",
    },
    {
      id: "wearable-26",
      name: "Xiaomi Smart Band 8 Pro",
      price: "₹4,999",
      desc: "Large Rectangular Display, GNSS Built-in",
      img: "assets/images/wearables/26.jpg",
    },
    {
      id: "wearable-27",
      name: "Fitbit Charge 6",
      price: "₹14,999",
      desc: "Accurate Heart Rate, Google Apps",
      img: "assets/images/wearables/27.jpg",
    },
    {
      id: "wearable-28",
      name: "Oura Ring Gen3",
      price: "₹28,999",
      desc: "Ultimate Sleep & Recovery Tracking",
      img: "assets/images/wearables/28.jpg",
    },
    {
      id: "wearable-29",
      name: "Samsung Galaxy Ring",
      price: "₹34,999",
      desc: "Seamless Galaxy Ecosystem Integration",
      img: "assets/images/wearables/29.jpg",
    },
    {
      id: "wearable-30",
      name: "Ultrahuman Ring Air",
      price: "₹28,499",
      desc: "Ultra-light Titanium, Metabolism Tracking",
      img: "assets/images/wearables/30.jpg",
    },
    {
      id: "wearable-31",
      name: "RingConn Smart Ring",
      price: "₹22,999",
      desc: "7-Day Battery, Advanced Vitals",
      img: "assets/images/wearables/31.jpg",
    },
    {
      id: "wearable-32",
      name: "Circular Smart Ring",
      price: "₹24,000",
      desc: "Vibration Alerts, Interchangeable Shells",
      img: "assets/images/wearables/32.jpg",
    },
    {
      id: "wearable-33",
      name: "Ray-Ban Meta Smart Glasses",
      price: "₹29,999",
      desc: "Capture POV Videos, Meta AI",
      img: "assets/images/wearables/33.jpg",
    },
    {
      id: "wearable-34",
      name: "Apple Vision Pro",
      price: "₹3,49,000",
      desc: "Spatial Computing, Micro-OLED Displays",
      img: "assets/images/wearables/34.jpg",
    },
    {
      id: "wearable-35",
      name: "Meta Quest 3",
      price: "₹49,990",
      desc: "Mixed Reality, Snapdragon XR2 Gen 2",
      img: "assets/images/wearables/35.jpg",
    },
    {
      id: "wearable-36",
      name: "XREAL Air 2 Pro AR Glasses",
      price: "₹45,000",
      desc: "Electrochromic Dimming, Massive Virtual Screen",
      img: "assets/images/wearables/36.jpg",
    },
    {
      id: "wearable-37",
      name: "Rokid Max AR Glasses",
      price: "₹39,999",
      desc: "120Hz Refresh Rate, 215-inch Max Screen",
      img: "assets/images/wearables/37.jpg",
    },
    {
      id: "wearable-38",
      name: "Lenovo Legion Glasses",
      price: "₹32,999",
      desc: "Wearable Private Gaming Monitor",
      img: "assets/images/wearables/38.jpg",
    },
    {
      id: "wearable-39",
      name: "Bose Frames Tenor",
      price: "₹21,900",
      desc: "Audio Sunglasses, Open Ear Audio",
      img: "assets/images/wearables/39.jpg",
    },
    {
      id: "wearable-40",
      name: "Razer Anzu Smart Glasses",
      price: "₹16,999",
      desc: "Blue Light Filtering, Low Latency Audio",
      img: "assets/images/wearables/40.jpg",
    },
  ],
  accessories: [
    {
      id: "acc-1",
      name: "Logitech MX Master 3S",
      price: "₹8,995",
      desc: "Ergonomic Design, MagSpeed Scroll",
      img: "assets/images/accessories/1.jpg",
    },
    {
      id: "acc-2",
      name: "Logitech G502 Hero Wired",
      price: "₹3,995",
      desc: "High-Performance Gaming, Tunable Weights",
      img: "assets/images/accessories/2.jpg",
    },
    {
      id: "acc-3",
      name: "Logitech G Pro X Superlight 2",
      price: "₹13,995",
      desc: "Ultra-lightweight Esports Mouse",
      img: "assets/images/accessories/3.jpg",
    },
    {
      id: "acc-4",
      name: "Razer DeathAdder V3 Pro",
      price: "₹12,999",
      desc: "Ergonomic Wireless Pro Gaming",
      img: "assets/images/accessories/4.jpg",
    },
    {
      id: "acc-5",
      name: "Razer Basilisk V3 Wired",
      price: "₹4,499",
      desc: "Customizable RGB, 11 Programmable Buttons",
      img: "assets/images/accessories/5.jpg",
    },
    {
      id: "acc-6",
      name: "Apple Magic Mouse",
      price: "₹7,500",
      desc: "Multi-Touch Surface, Wireless Bluetooth",
      img: "assets/images/accessories/6.jpg",
    },
    {
      id: "acc-7",
      name: "Corsair Dark Core RGB Pro",
      price: "₹7,999",
      desc: "Sub-1ms Wireless, Qi Wireless Charging",
      img: "assets/images/accessories/7.jpg",
    },
    {
      id: "acc-8",
      name: "SteelSeries Aerox 3 Wireless",
      price: "₹8,999",
      desc: "Ultra-lightweight, Water Resistant Build",
      img: "assets/images/accessories/8.jpg",
    },
    {
      id: "acc-9",
      name: "Asus ROG Gladius III Wireless",
      price: "₹9,999",
      desc: "Tri-mode Connectivity, AimPoint Optical",
      img: "assets/images/accessories/9.jpg",
    },
    {
      id: "acc-10",
      name: "Asus ROG Harpe Ace Aim Lab",
      price: "₹11,999",
      desc: "Pro-Tested Esports Mouse, 54g",
      img: "assets/images/accessories/10.jpg",
    },
    {
      id: "acc-11",
      name: "HyperX Pulsefire Haste 2",
      price: "₹7,490",
      desc: "Solid Shell Wireless, 100hr Battery",
      img: "assets/images/accessories/11.jpg",
    },
    {
      id: "acc-12",
      name: "Glorious Model O Wireless",
      price: "₹7,999",
      desc: "Honeycomb Shell, Brilliant RGB",
      img: "assets/images/accessories/12.jpg",
    },
    {
      id: "acc-13",
      name: "Dell Premier Rechargeable MS7421W",
      price: "₹6,499",
      desc: "Long Battery Life, Multi-device Sync",
      img: "assets/images/accessories/13.jpg",
    },
    {
      id: "acc-14",
      name: "HP 930 Creator Wireless",
      price: "₹7,999",
      desc: "Customizable Buttons, Glass Track Sensor",
      img: "assets/images/accessories/14.jpg",
    },
    {
      id: "acc-15",
      name: "Lenovo Legion M600s Wireless",
      price: "₹5,999",
      desc: "Ambidextrous Design, Fast Charge",
      img: "assets/images/accessories/15.jpg",
    },
    {
      id: "acc-16",
      name: "Microsoft Bluetooth Ergonomic",
      price: "₹3,499",
      desc: "All-day Comfort, Aluminum Thumbrest",
      img: "assets/images/accessories/16.jpg",
    },
    {
      id: "acc-17",
      name: "Keychron M3 Wireless Mouse",
      price: "₹4,499",
      desc: "Lightweight, PAW3395 Sensor",
      img: "assets/images/accessories/17.jpg",
    },
    {
      id: "acc-18",
      name: "BenQ Zowie EC2-CW Wireless",
      price: "₹14,990",
      desc: "Ergonomic Esports Standard, Stable Receiver",
      img: "assets/images/accessories/18.jpg",
    },
    {
      id: "acc-19",
      name: "Logitech Pebble Mouse 2 M350s",
      price: "₹1,995",
      desc: "Slim Profile, Silent Clicks",
      img: "assets/images/accessories/19.jpg",
    },
    {
      id: "acc-20",
      name: "SteelSeries Rival 3 Wired",
      price: "₹2,999",
      desc: "TrueMove Core Sensor, Brilliant Prism RGB",
      img: "assets/images/accessories/20.jpg",
    },
    {
      id: "acc-21",
      name: "Logitech MX Keys S Wireless",
      price: "₹10,995",
      desc: "Fluid Typing, Smart Illumination",
      img: "assets/images/accessories/21.jpg",
    },
    {
      id: "acc-22",
      name: "Logitech G915 TKL Wireless",
      price: "₹18,995",
      desc: "Low-Profile GL Switches, LIGHTSPEED",
      img: "assets/images/accessories/22.jpg",
    },
    {
      id: "acc-23",
      name: "Logitech Pebble Keys 2 K380s",
      price: "₹2,995",
      desc: "Multi-Device, Minimalist Design",
      img: "assets/images/accessories/23.jpg",
    },
    {
      id: "acc-24",
      name: "Razer Huntsman V3 Pro",
      price: "₹22,999",
      desc: "Analog Optical Switches, Rapid Trigger",
      img: "assets/images/accessories/24.jpg",
    },
    {
      id: "acc-25",
      name: "Razer BlackWidow V4 Pro",
      price: "₹20,999",
      desc: "Command Dial, Immersive Underglow",
      img: "assets/images/accessories/25.jpg",
    },
    {
      id: "acc-26",
      name: "Razer DeathStalker V2 Pro",
      price: "₹19,999",
      desc: "Low-Profile Optical, Ultra-Slim Wireless",
      img: "assets/images/accessories/26.jpg",
    },
    {
      id: "acc-27",
      name: "Apple Magic Keyboard with Touch ID",
      price: "₹14,500",
      desc: "Rechargeable, Secure Authentication",
      img: "assets/images/accessories/27.jpg",
    },
    {
      id: "acc-28",
      name: "Keychron Q1 Pro Wireless Custom",
      price: "₹18,999",
      desc: "QMK/VIA Support, Full Aluminum Body",
      img: "assets/images/accessories/28.jpg",
    },
    {
      id: "acc-29",
      name: "Keychron K2 V2 Wireless",
      price: "₹7,999",
      desc: "Compact 75% Layout, Hot-swappable",
      img: "assets/images/accessories/29.jpg",
    },
    {
      id: "acc-30",
      name: "Corsair K100 RGB Optical",
      price: "₹19,999",
      desc: "AXON Hyper-Processing, iCUE Control Wheel",
      img: "assets/images/accessories/30.jpg",
    },
    {
      id: "acc-31",
      name: "Corsair K70 MAX RGB Magnetic",
      price: "₹17,999",
      desc: "Adjustable Actuation, MGX Switches",
      img: "assets/images/accessories/31.jpg",
    },
    {
      id: "acc-32",
      name: "SteelSeries Apex Pro TKL",
      price: "₹21,999",
      desc: "OmniPoint 2.0 Adjustable Switches",
      img: "assets/images/accessories/32.jpg",
    },
    {
      id: "acc-33",
      name: "Asus ROG Azoth Wireless Custom",
      price: "₹23,999",
      desc: "OLED Display, Gasket Mount Design",
      img: "assets/images/accessories/33.jpg",
    },
    {
      id: "acc-34",
      name: "Wooting 60HE Analog",
      price: "₹16,999",
      desc: "Full Analog Control, Rapid Trigger",
      img: "assets/images/accessories/34.jpg",
    },
    {
      id: "acc-35",
      name: "HyperX Alloy Origins Core",
      price: "₹8,490",
      desc: "Aircraft-grade Aluminum, TKL Form Factor",
      img: "assets/images/accessories/35.jpg",
    },
    {
      id: "acc-36",
      name: "Ducky One 3 Mini",
      price: "₹10,999",
      desc: "Quack Mechanics, Hot-Swappable 60%",
      img: "assets/images/accessories/36.jpg",
    },
    {
      id: "acc-37",
      name: "NuPhy Air75 V2 Wireless",
      price: "₹11,999",
      desc: "Ultra-slim Mechanical, PBT Keycaps",
      img: "assets/images/accessories/37.jpg",
    },
    {
      id: "acc-38",
      name: "EPOMAKER TH80 Pro",
      price: "₹8,999",
      desc: "75% Layout, Programmable Metal Knob",
      img: "assets/images/accessories/38.jpg",
    },
    {
      id: "acc-39",
      name: "Dell Premier Collaboration KB900",
      price: "₹9,999",
      desc: "Zoom Touch Controls, Proximity Sensor",
      img: "assets/images/accessories/39.jpg",
    },
    {
      id: "acc-40",
      name: "Lenovo ThinkPad TrackPoint Keyboard II",
      price: "₹8,999",
      desc: "Iconic TrackPoint, Wireless Connectivity",
      img: "assets/images/accessories/40.jpg",
    },
  ],
  drones: [
    {
      id: "audio-1",
      name: "Apple AirPods Pro (2nd Gen)",
      price: "₹24,900",
      desc: "Active Noise Cancellation, Spatial Audio",
      img: "assets/images/headphones/1.jpg",
    },
    {
      id: "audio-2",
      name: "Sony WF-1000XM5",
      price: "₹24,990",
      desc: "Industry Leading ANC, Hi-Res Audio",
      img: "assets/images/headphones/2.jpg",
    },
    {
      id: "audio-3",
      name: "Bose QuietComfort Ultra Earbuds",
      price: "₹25,900",
      desc: "World-Class Noise Cancellation",
      img: "assets/images/headphones/3.jpg",
    },
    {
      id: "audio-4",
      name: "Sennheiser Momentum True Wireless 4",
      price: "₹24,990",
      desc: "Signature Sound, Auracast Support",
      img: "assets/images/headphones/4.jpg",
    },
    {
      id: "audio-5",
      name: "Samsung Galaxy Buds 2 Pro",
      price: "₹14,999",
      desc: "24-bit Hi-Fi Audio, Seamless Sync",
      img: "assets/images/headphones/5.jpg",
    },
    {
      id: "audio-6",
      name: "Samsung Galaxy Buds FE",
      price: "₹7,999",
      desc: "Ergonomic Fit, Powerful Bass",
      img: "assets/images/headphones/6.jpg",
    },
    {
      id: "audio-7",
      name: "Google Pixel Buds Pro",
      price: "₹15,990",
      desc: "Custom AI Audio, Volume EQ",
      img: "assets/images/headphones/7.jpg",
    },
    {
      id: "audio-8",
      name: "Jabra Elite 10",
      price: "₹18,999",
      desc: "Advanced Dolby Atmos, Comfort Fit",
      img: "assets/images/headphones/8.jpg",
    },
    {
      id: "audio-9",
      name: "Beats Fit Pro",
      price: "₹19,900",
      desc: "Secure Wingtips, Spatial Audio",
      img: "assets/images/headphones/9.jpg",
    },
    {
      id: "audio-10",
      name: "Nothing Ear (2)",
      price: "₹8,999",
      desc: "Hi-Res Audio, Transparent Design",
      img: "assets/images/headphones/10.jpg",
    },
    {
      id: "audio-11",
      name: "OnePlus Buds Pro 2",
      price: "₹9,999",
      desc: "Dynaudio Co-created, Deep Bass",
      img: "assets/images/headphones/11.jpg",
    },
    {
      id: "audio-12",
      name: "Sony LinkBuds S",
      price: "₹12,990",
      desc: "Ultra-small, High-quality Noise Canceling",
      img: "assets/images/headphones/12.jpg",
    },
    {
      id: "audio-13",
      name: "Anker Soundcore Liberty 4 NC",
      price: "₹7,999",
      desc: "Reduces Noise by up to 98.5%",
      img: "assets/images/headphones/13.jpg",
    },
    {
      id: "audio-14",
      name: "Realme Buds Air 5 Pro",
      price: "₹4,999",
      desc: "50dB Active Noise Cancellation",
      img: "assets/images/headphones/14.jpg",
    },
    {
      id: "audio-15",
      name: "Sony WH-1000XM5",
      price: "₹29,990",
      desc: "Premium Over-Ear ANC Headphones",
      img: "assets/images/headphones/15.jpg",
    },
    {
      id: "audio-16",
      name: "Apple AirPods Max",
      price: "₹59,900",
      desc: "High-fidelity Audio, Computational Acoustics",
      img: "assets/images/headphones/16.jpg",
    },
    {
      id: "audio-17",
      name: "Bose QuietComfort Ultra Headphones",
      price: "₹35,900",
      desc: "Spatialized Audio, Premium Design",
      img: "assets/images/headphones/17.jpg",
    },
    {
      id: "audio-18",
      name: "Sennheiser Momentum 4 Wireless",
      price: "₹29,990",
      desc: "Audiophile-inspired Sound, 60h Battery",
      img: "assets/images/headphones/18.jpg",
    },
    {
      id: "audio-19",
      name: "Bowers & Wilkins Px8",
      price: "₹59,900",
      desc: "Luxury Design, High-resolution Sound",
      img: "assets/images/headphones/19.jpg",
    },
    {
      id: "audio-20",
      name: "Shure AONIC 50 Gen 2",
      price: "₹34,990",
      desc: "Studio-quality Sound, Adjustable ANC",
      img: "assets/images/headphones/20.jpg",
    },
    {
      id: "audio-21",
      name: "Beats Studio Pro",
      price: "₹34,900",
      desc: "Fully Custom Acoustic Platform",
      img: "assets/images/headphones/21.jpg",
    },
    {
      id: "audio-22",
      name: "JBL Tour One M2",
      price: "₹19,999",
      desc: "True Adaptive Noise Cancelling",
      img: "assets/images/headphones/22.jpg",
    },
    {
      id: "audio-23",
      name: "Marshall Major V",
      price: "₹14,999",
      desc: "100+ Hours of Wireless Playtime",
      img: "assets/images/headphones/23.jpg",
    },
    {
      id: "audio-24",
      name: "Sony WH-CH720N",
      price: "₹9,990",
      desc: "Lightweight Design, Noise Canceling",
      img: "assets/images/headphones/24.jpg",
    },
    {
      id: "audio-25",
      name: "Anker Soundcore Space Q45",
      price: "₹12,999",
      desc: "Adaptive ANC, LDAC Hi-Res Audio",
      img: "assets/images/headphones/25.jpg",
    },
    {
      id: "audio-26",
      name: "Skullcandy Crusher ANC 2",
      price: "₹19,999",
      desc: "Sensory Bass, Personal Sound Setup",
      img: "assets/images/headphones/26.jpg",
    },
    {
      id: "audio-27",
      name: "JBL Live 660NC",
      price: "₹9,999",
      desc: "Signature Sound, Adaptive Noise Cancelling",
      img: "assets/images/headphones/27.jpg",
    },
    {
      id: "audio-28",
      name: "SteelSeries Arctis Nova Pro Wireless",
      price: "₹34,990",
      desc: "Almighty Audio, Active Noise Cancellation",
      img: "assets/images/headphones/28.jpg",
    },
    {
      id: "audio-29",
      name: "Razer BlackShark V2 Pro",
      price: "₹19,999",
      desc: "Pro-level Esports Gaming Headset",
      img: "assets/images/headphones/29.jpg",
    },
    {
      id: "audio-30",
      name: "Logitech G Pro X 2 LIGHTSPEED",
      price: "₹22,995",
      desc: "Graphene Drivers, Pro-grade Wireless",
      img: "assets/images/headphones/30.jpg",
    },
    {
      id: "audio-31",
      name: "HyperX Cloud III Wireless",
      price: "₹14,990",
      desc: "120 Hours Battery, Ultimate Comfort",
      img: "assets/images/headphones/31.jpg",
    },
    {
      id: "audio-32",
      name: "Astro A50 X",
      price: "₹39,999",
      desc: "LIGHTSPEED Wireless, Multi-system Hub",
      img: "assets/images/headphones/32.jpg",
    },
    {
      id: "audio-33",
      name: "Corsair Virtuoso RGB Wireless XT",
      price: "₹25,999",
      desc: "Simultaneous Dual-wireless Connectivity",
      img: "assets/images/headphones/33.jpg",
    },
    {
      id: "audio-34",
      name: "Asus ROG Delta S Wireless",
      price: "₹17,999",
      desc: "AI Noise-Canceling Mic, Dual Wireless",
      img: "assets/images/headphones/34.jpg",
    },
    {
      id: "audio-35",
      name: "Sony INZONE H9",
      price: "₹24,990",
      desc: "Spatial Sound for Gaming, Noise Canceling",
      img: "assets/images/headphones/35.jpg",
    },
    {
      id: "audio-36",
      name: "Turtle Beach Stealth Pro",
      price: "₹32,999",
      desc: "Premium Multiplatform Wireless Headset",
      img: "assets/images/headphones/36.jpg",
    },
    {
      id: "audio-37",
      name: "JBL Quantum 910 Wireless",
      price: "₹22,999",
      desc: "QuantumSPATIAL 360, Active Noise Cancelling",
      img: "assets/images/headphones/37.jpg",
    },
    {
      id: "audio-38",
      name: "Razer Kraken V3 Pro",
      price: "₹18,999",
      desc: "Haptic Feedback Gaming Headset",
      img: "assets/images/headphones/38.jpg",
    },
    {
      id: "audio-39",
      name: "Logitech G733 LIGHTSPEED",
      price: "₹13,995",
      desc: "Colorful, Ultra-lightweight Wireless",
      img: "assets/images/headphones/39.jpg",
    },
    {
      id: "audio-40",
      name: "Drop + Sennheiser PC38X",
      price: "₹16,999",
      desc: "Audiophile-grade Gaming Headset",
      img: "assets/images/headphones/40.jpg",
    },
  ],
};
// ==========================================
// 2. CART SYSTEM (WITH HAPTICS)
// ==========================================
let cart = [];
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
let isCartOpen = false;

function initCart() {
  const storedCart = localStorage.getItem("yntraCart");
  if (storedCart) {
    cart = JSON.parse(storedCart);
    updateCartCounter();
  }
}

function addToCart(productId) {
  const product = latestDrops.find((p) => p.id === productId);
  if (!product) return;

  // HAPTIC FEEDBACK (Professional Mobile Touch)
  if (navigator.vibrate) navigator.vibrate(50);

  const existingItem = cart.find(
    (item) => String(item.id) === String(productId),
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
   cart.push({
    id: productId,
    name: product.name,
    price: product.price,
    image: product.image, 
    quantity: 1,

    });
  }
  saveCart();
  closeModal();
  triggerCartFeedback();
}

// Update the parameters to accept imageSrc
function portalAddToCart(name, priceString, imageSrc) {
  if (navigator.vibrate) navigator.vibrate(50);

  const tempId = "db-" + Date.now() + Math.floor(Math.random() * 1000);
  cart.push({
    id: tempId,
    name: name,
    price: priceString,
    image: imageSrc, // <-- Save the image to the cart
    quantity: 1,
  });
  saveCart();
  triggerCartFeedback();


  // Toast Notification for Portal
  const btn = event.target;
  const originalText = btn.innerText;
  btn.innerText = "ADDED";
  btn.classList.add("bg-green-500", "text-white");
  setTimeout(() => {
    btn.innerText = originalText;
    btn.classList.remove("bg-green-500", "text-white");
  }, 1000);
}

function triggerCartFeedback() {
  const countBadge = document.getElementById("cart-count");
  countBadge.classList.remove("hidden");

  // GSAP Bounce for smoother animation
  gsap.fromTo(
    countBadge,
    { scale: 1.5 },
    { scale: 1, duration: 0.3, ease: "back.out(1.7)" },
  );

  updateCartCounter();
  if (!isCartOpen) toggleCartDrawer();
}

function removeFromCart(id) {
  cart = cart.filter((item) => String(item.id) !== String(id));
  saveCart();
  renderCartItems();
}

function updateQty(id, change) {
  const item = cart.find((i) => String(i.id) === String(id));
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(id);
      return;
    }
    saveCart();
    renderCartItems();
  }
}

function saveCart() {
  localStorage.setItem("yntraCart", JSON.stringify(cart));
  updateCartCounter();
}

function updateCartCounter() {
  const counterEl = document.getElementById("cart-count");
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  if (totalItems > 0) {
    counterEl.innerText = totalItems;
    counterEl.classList.remove("hidden");
  } else {
    counterEl.classList.add("hidden");
  }
}

function toggleCartDrawer() {
  isCartOpen = !isCartOpen;
  if (isCartOpen) {
    renderCartItems();
    cartSidebar.classList.remove("translate-x-full");
    cartOverlay.classList.remove("hidden");
    cartOverlay.classList.remove("opacity-0");
    document.body.style.overflow = "hidden";
  } else {
    cartSidebar.classList.add("translate-x-full");
    cartOverlay.classList.add("opacity-0");
    setTimeout(() => cartOverlay.classList.add("hidden"), 300);
    document.body.style.overflow = "auto";
  }
}

function renderCartItems() {
  const container = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total-price");

  if (!cart || cart.length === 0) {
    container.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full opacity-50">
                <i class="fa-solid fa-microchip text-4xl mb-4 text-gray-600"></i>
                <p class="font-mono text-xs tracking-widest uppercase">System Empty</p>
            </div>`;
    totalEl.innerText = "₹0";
    return;
  }

  let totalAmount = 0;
  container.innerHTML = cart
    .map((item) => {
      const cleanPrice = item.price.toString().replace(/[^\d]/g, "");
      const numericPrice = parseInt(cleanPrice) || 0;
      const itemTotal = numericPrice * item.quantity;
      totalAmount += itemTotal;

     // Directly use the image we saved in the cart, or a fallback if it's missing
      let imgSrc = item.image || "assets/images/placeholder.png";

      return `
        <div class="flex gap-4 p-4 bg-white/5 border border-white/5 rounded-lg group hover:border-yntra-red/30 transition-colors">
            <div class="w-16 h-16 bg-black rounded overflow-hidden flex-shrink-0">
                <img src="${imgSrc}" class="w-full h-full object-cover grayscale group-hover:grayscale-0" onerror="this.src='https://via.placeholder.com/80'" alt="${item.name}">
            </div>
            <div class="flex-1 flex flex-col justify-between">
                <div>
                    <h4 class="font-display font-bold text-xs text-white leading-tight line-clamp-1">${item.name}</h4>
                    <p class="text-yntra-red text-[10px] font-mono mt-1">${item.price}</p>
                </div>
                <div class="flex justify-between items-end mt-2">
                    <div class="flex items-center bg-black border border-white/10 rounded px-2 py-0.5">
                        <button onclick="updateQty('${item.id}', -1)" class="text-gray-500 hover:text-white px-2 py-1 text-xs">-</button>
                        <span class="text-[10px] font-mono w-6 text-center text-white">${item.quantity}</span>
                        <button onclick="updateQty('${item.id}', 1)" class="text-gray-500 hover:text-white px-2 py-1 text-xs">+</button>
                    </div>
                    <button onclick="removeFromCart('${item.id}')" class="text-gray-600 hover:text-yntra-red transition-colors text-[9px] tracking-wider uppercase">
                        Remove
                    </button>
                </div>
            </div>
        </div>`;
    })
    .join("");

  totalEl.innerText = "₹" + totalAmount.toLocaleString("en-IN");
}

// ==========================================
// 3. PAYMENT LOGIC
// ==========================================
function checkoutProcess() {
  if (cart.length === 0) {
    alert("SYSTEM ERROR: CART EMPTY");
    return;
  }

  const session = JSON.parse(localStorage.getItem("yntraSession"));
  // Optional: Bypass login for testing if needed, but keeping security check
  if (!session) {
    if (
      confirm(
        "⚠ ACCESS DENIED\n\nAuthentication required for transaction protocol. Initialize login?",
      )
    ) {
      window.location.href = "login.html";
    }
    return;
  }

  toggleCartDrawer();
  const modal = document.getElementById("payment-modal");
  const amount = document.getElementById("cart-total-price").innerText;
  document.getElementById("pay-amount").innerText = amount;

  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.remove("opacity-0", "pointer-events-none");
    modal.classList.add("flex");
  }, 50);
}

function handlePayment(e) {
  e.preventDefault();
  const btn = document.getElementById("pay-btn");
  const originalText = btn.innerHTML;

  btn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin mr-2"></i> PROCESSING...`;
  btn.disabled = true;
  btn.classList.add("opacity-75", "cursor-not-allowed");

  setTimeout(() => {
    const session = JSON.parse(localStorage.getItem("yntraSession"));

    btn.innerHTML = `<i class="fa-solid fa-check mr-2"></i> APPROVED`;
    btn.classList.remove("bg-white", "text-black");
    btn.classList.add("bg-green-500", "text-white");

    // Haptic Success
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);

    setTimeout(() => {
      alert(
        `✅ TRANSACTION SUCCESSFUL\n\nOrder ID: YNT-${Math.floor(Math.random() * 10000)}\nAgent: ${session.name}\nStatus: Dispatching Assets...`,
      );
      cart = [];
      saveCart();
      renderCartItems();
      closePaymentModal();

      btn.innerHTML = originalText;
      btn.disabled = false;
      btn.classList.remove(
        "opacity-75",
        "cursor-not-allowed",
        "bg-green-500",
        "text-white",
      );
      btn.classList.add("bg-white", "text-black");
    }, 1000);
  }, 3000);
}

function closePaymentModal() {
  const modal = document.getElementById("payment-modal");
  modal.classList.add("opacity-0", "pointer-events-none");
  setTimeout(() => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }, 300);
}

// ==========================================
// 4. MODAL & PORTAL
// ==========================================
const modal = document.getElementById("product-modal");

function openModal(productId) {
  const product = latestDrops.find((p) => p.id === productId);
  if (!product) return;

  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-title").innerText = product.name;
  document.getElementById("modal-price").innerText = product.price;
  document.getElementById("modal-desc").innerText = product.description;

  const oldBtn = document.getElementById("modal-add-to-cart-btn");
  const newBtn = oldBtn.cloneNode(true);
  oldBtn.parentNode.replaceChild(newBtn, oldBtn);

  // Update button text content
  newBtn.innerHTML = `Add <i class="fa-solid fa-plus ml-1"></i>`;
  newBtn.onclick = () => addToCart(productId);

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  setTimeout(() => modal.classList.remove("hidden-modal"), 10);
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.add("hidden-modal");
  setTimeout(() => {
    modal.classList.remove("flex");
    modal.classList.add("hidden");
  }, 300);
  document.body.style.overflow = "auto";
}

// Close on backdrop click
modal.addEventListener("click", (e) => {
  // Only close if clicking the backdrop (not content)
  if (e.target === modal) closeModal();
});

function buyNowClicked() {
  // Simulated Buy Now - adds to cart and opens checkout
  const title = document.getElementById("modal-title").innerText;
  const product = latestDrops.find((p) => p.name === title);
  if (product) {
    addToCart(product.id);
    setTimeout(checkoutProcess, 500);
  }
}
// 1. Updated openPortal Function (Category yaad rakhne ke liye)
function openPortal(catId) {
  currentOpenCategory = catId; // Save current category name

  const category = arsenalCategories.find((c) => c.id === catId);
  if (!category) return;

  document.getElementById("portal-title").innerText = category.name;

  let items = productsDB[catId] || [];

  // Slider ko Reset karo Max Value par
  const slider = document.getElementById("price-slider");
  const priceDisplay = document.getElementById("filter-display-price");

  if (slider && priceDisplay) {
    slider.value = 500000; // Reset to max
    priceDisplay.innerText = "₹5,00,000";
  }

  // Products dikhao
  renderPortalGrid(items);

  const portal = document.getElementById("category-portal");
  portal.classList.remove("translate-y-full");
  document.body.style.overflow = "hidden";
}

// 2. New Filter Function (Jo slider hilane par chalega)
function applyPriceFilter() {
  const slider = document.getElementById("price-slider");
  const display = document.getElementById("filter-display-price");

  // 1. Slider ki value lo
  const maxPrice = parseInt(slider.value);

  // 2. Display update karo
  display.innerText = "₹" + maxPrice.toLocaleString("en-IN");

  // 3. Data nikalo current category ka
  const allItems = productsDB[currentOpenCategory] || [];

  // 4. Filter logic
  const filteredItems = allItems.filter((item) => {
    // "₹3,49,900" ko 349900 number mein badalna
    const rawPrice = parseInt(item.price.replace(/[^\d]/g, ""));
    return rawPrice <= maxPrice;
  });

  // 5. Grid dobara banao filtered items ke sath
  renderPortalGrid(filteredItems);
}

function closePortal() {
  document.getElementById("category-portal").classList.add("translate-y-full");
  document.body.style.overflow = "auto";
}

function filterPortalItems() {
  // Placeholder for search/filter logic if needed
  const range = document.querySelector(".tech-slider");
  if (range) {
    document.getElementById("portal-price-value").innerText =
      `₹${parseInt(range.value).toLocaleString("en-IN")}`;
  }
}

function renderPortalGrid(items) {
  const grid = document.getElementById("portal-grid");
  
  // FIX 1: Syntax error solved. Agar items nahi hain to clean message aayega.
  if (items.length === 0) {
    grid.innerHTML = `<div class="text-gray-500 font-mono text-center col-span-full py-10">No items found in this category.</div>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
        <div class="bg-[#111] rounded-xl overflow-hidden border border-white/5 group hover:border-yntra-red/50 transition-all duration-300">
            <div class="h-40 md:h-48 relative p-6 flex items-center justify-center bg-black/50">
                <img src="${item.img}" class="h-24 md:h-32 object-contain group-hover:scale-110 transition-transform duration-500" onerror="this.src='https://via.placeholder.com/300?text=IMG+ERROR'">
                
                <div class="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button onclick="portalAddToCart('${item.name}', '${item.price}', '${item.img}')" class="px-6 py-2 bg-white text-black font-bold uppercase text-[10px] tracking-widest hover:bg-yntra-red hover:text-white transition-colors">
                        Add to Cart
                    </button>
                </div>
            </div>
            
            <div class="p-4 md:p-5 border-t border-white/5">
                <h4 class="text-white font-bold font-display text-xs md:text-sm truncate">${item.name}</h4>
                <div class="flex justify-between items-center mt-3">
                        <span class="text-yntra-red font-mono text-xs md:text-sm">${item.price}</span>
                        <span class="text-[9px] md:text-[10px] text-green-500 font-mono bg-green-900/20 px-2 py-0.5 rounded">IN STOCK</span>
                </div>
                <p class="text-[9px] text-gray-500 font-mono mt-2 truncate">${item.desc}</p>
            </div>
        </div>
    `
    )
    .join("");
}
// ==========================================
// 5. ANIMATIONS (HYBRID SCROLL SYSTEM)
// ==========================================

function renderHero() {
  const wrapper = document.getElementById("slider-wrapper");
  if (!wrapper) return;

  // Images ko HTML me inject karna
  wrapper.innerHTML = heroSlides
    .map(
      (slide, index) => `
        <div class="hero-slide" id="slide-${index}">
            <img src="${slide.img}" 
                 class="hero-img" 
                 alt="Hero Visual"
                 onerror="this.src='${slide.fallback}'">
        </div>
    `,
    )
    .join("");

  // Initial Set: Pehli slide ko ready karo
  // Pehli slide ko scale 1.2 par set karte hain taaki wo Zoom-Out kar sake
  gsap.set("#slide-0", { opacity: 1, visibility: "visible", zIndex: 1 });
  gsap.set("#slide-0 .hero-img", { scale: 1.2 });

  // Text Set karo
  document.getElementById("hero-title").innerText = heroSlides[0].title;
  document.getElementById("hero-subtitle").innerText = heroSlides[0].sub;

  // Text Reveal Animation
  gsap.to(["#hero-title", "#hero-subtitle"], {
    y: "0%",
    opacity: 1,
    duration: 1.2,
    ease: "power3.out",
    stagger: 0.1,
  });
}

function startHeroAnimation() {
  const slides = document.querySelectorAll(".hero-slide");
  const totalSlides = slides.length;
  const duration = 6; // Ek slide kitni der chalegi
  const fadeTime = 1.5; // Crossfade time

  let currentIndex = 0;

  function runSlideSequence() {
    const nextIndex = (currentIndex + 1) % totalSlides;

    const currentSlide = slides[currentIndex];
    const nextSlide = slides[nextIndex];
    const currentImg = currentSlide.querySelector("img");
    const nextImg = nextSlide.querySelector("img");

    const titleEl = document.getElementById("hero-title");
    const subEl = document.getElementById("hero-subtitle");
    const progressEl = document.getElementById("slide-progress");

    // 1. ALTERNATING ZOOM EFFECT
    const isZoomIn = nextIndex % 2 !== 0;
    const startScale = isZoomIn ? 1.0 : 1.2;
    const endScale = isZoomIn ? 1.2 : 1.0;

    // --- BUG FIX HERE ---
    // Current slide ko z-index 1 par set karo taaki wo incoming slide ke neeche chala jaye
    gsap.set(currentSlide, { zIndex: 1 });

    // Next Slide Setup (Isse z-index 2 par rakho taaki ye upar aaye)
    gsap.set(nextSlide, { zIndex: 2, opacity: 0, visibility: "visible" });
    gsap.set(nextImg, { scale: startScale }); // Start position set karo

    // 2. TEXT ANIMATION
    const textTl = gsap.timeline();
    textTl
      .to([titleEl, subEl], {
        y: "-100%",
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      })
      .call(() => {
        titleEl.innerText = heroSlides[nextIndex].title;
        subEl.innerText = heroSlides[nextIndex].sub;
      })
      .to([titleEl, subEl], {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
      });

    // 3. IMAGE CROSSFADE & ZOOM
    const imgTl = gsap.timeline({
      onComplete: () => {
        // Cleanup: Purani slide ko reset karo
        gsap.set(currentSlide, { opacity: 0, visibility: "hidden", zIndex: 0 });
        currentIndex = nextIndex; // Index update
        runSlideSequence(); // Loop continue karo
      },
    });

    imgTl
      .to(
        nextSlide,
        { opacity: 1, duration: fadeTime, ease: "power1.inOut" },
        0,
      ) // Fade In
      .to(nextImg, { scale: endScale, duration: duration, ease: "none" }, 0) // Zoom Move
      .fromTo(
        progressEl,
        { width: "0%" },
        { width: "100%", duration: duration, ease: "linear" },
        0,
      ); // Progress Bar
  }

  // --- INITIAL START ---
  // Pehli slide ka motion start karo
  gsap.set(slides[0], { zIndex: 2 }); // Initial slide ko z-index 2 do
  gsap.to(slides[0].querySelector("img"), {
    scale: 1.0,
    duration: duration,
    ease: "none",
  });

  // Progress bar start
  gsap.fromTo(
    "#slide-progress",
    { width: "0%" },
    { width: "100%", duration: duration, ease: "linear" },
  );

  // Loop trigger
  gsap.delayedCall(duration - fadeTime, runSlideSequence);
}

// --- LATEST DROPS RENDER FUNCTION ---
function renderLatestDrops() {
  const grid = document.getElementById("latest-grid");
  if (!grid) return;

  const isDesktop = window.matchMedia("(hover: hover)").matches;

  grid.innerHTML = latestDrops
    .map(
      (product) => `
        <div class="min-w-[85vw] md:min-w-0 md:w-full group relative h-[450px] md:h-[500px] snap-center perspective-1000 flex-shrink-0"
             ${isDesktop ? `onmousemove="handleCardTilt(event, this)" onmouseleave="resetCardTilt(this)"` : ""}>
            
            <div class="card-inner absolute inset-0 bg-white/5 border border-white/10 rounded-xl overflow-hidden transition-all duration-100 ease-out transform-style-3d shadow-lg group-hover:border-yntra-red/50">
                
                <div class="h-[65%] w-full relative overflow-hidden bg-[#0a0a0a]">
                    <img src="${product.image}" 
                         class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
                         onerror="this.src='https://via.placeholder.com/400x500/000000/FFFFFF?text=Product'"
                         alt="${product.name}">
                    
                    <span class="absolute top-4 right-4 bg-yntra-red/90 text-white text-[10px] font-bold px-2 py-1 tracking-widest z-20 backdrop-blur-sm">NEW</span>
                </div>

                <div class="h-[35%] p-5 md:p-6 relative bg-[#111] border-t border-white/5 flex flex-col justify-between transform-style-3d">
                    <div class="transform translate-z-10">
                        <div class="flex justify-between items-start mb-1">
                            <h3 class="text-lg md:text-xl font-bold font-display text-white group-hover:text-yntra-red transition-colors truncate pr-2">${product.name}</h3>
                            <p class="text-yntra-red font-mono text-sm whitespace-nowrap">${product.price}</p>
                        </div>
                        <p class="text-[10px] md:text-xs text-gray-500 font-mono line-clamp-2">${product.description}</p>
                    </div>
                    
                    <button onclick="openModal(${product.id})" class="w-full py-3 bg-white hover:bg-yntra-red hover:text-white text-black font-bold uppercase tracking-widest text-[10px] md:text-xs transition-colors transform translate-z-20 mt-2">
                        View Details
                    </button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

function handleCardTilt(e, container) {
  // PERFORMANCE: Disable tilt on small screens/touch devices
  if (window.innerWidth < 768) return;

  const card = container.querySelector(".card-inner");
  const rect = container.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5; // Reduced intensity
  const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;

  card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
}

function resetCardTilt(container) {
  const card = container.querySelector(".card-inner");
  card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
}

// --- HYBRID ARSENAL RENDER ---
function renderArsenal() {
  const track = document.getElementById("arsenal-track");
  if (!track) return;

  // Note the 'snap-center' class addition for mobile CSS snap
  track.innerHTML = arsenalCategories
    .map(
      (cat) => `
         <div onclick="openPortal('${cat.id}')" class="snap-center group relative w-[80vw] md:w-[450px] h-[400px] md:h-[500px] flex-shrink-0 bg-[#111] border border-white/10 rounded-3xl overflow-hidden cursor-pointer hover:border-yntra-red transition-all duration-500">
            <img src="${cat.img}" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110">
            
            <div class="absolute bottom-0 left-0 w-full p-6 md:p-8 bg-gradient-to-t from-black to-transparent">
                <h3 class="text-3xl md:text-4xl font-display font-bold text-white uppercase">${cat.name}</h3>
                <p class="text-yntra-red font-mono text-[10px] md:text-xs tracking-widest mt-2 group-hover:translate-x-2 transition-transform">CLICK TO ACCESS</p>
            </div>
         </div>
    `,
    )
    .join("");

  // GSAP MatchMedia: Only animate scroll on Desktop
  let mm = gsap.matchMedia();

  mm.add("(min-width: 769px)", () => {
    const scrollAmount = track.scrollWidth - window.innerWidth + 200;
    gsap.to(track, {
      x: -scrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: "#arsenal-section",
        pin: true,
        scrub: 1,
        end: () => "+=" + scrollAmount,
      },
    });
  });

  // Mobile relies on CSS 'overflow-x-auto' and 'snap-type' defined in HTML
}

function initPS5Promo() {
  gsap.fromTo(
    ".progress-strip",
    { width: "0%" },
    {
      width: "85%",
      duration: 2,
      ease: "power2.out",
      scrollTrigger: { trigger: "#ps5-showcase", start: "top 70%" },
    },
  );
}

function activatePS5Engine() {
  const ps5Data = {
    id: 999,
    name: "PlayStation 5 Pro",
    price: "₹49,990",
    image: "assets/images/system-core/ps5 (1).png",
    description: "8K Gaming Console. Limited Edition.",
  };
  if (!latestDrops.find((p) => p.id === 999)) latestDrops.push(ps5Data);
}

function startCountdown() {
  // Simple countdown logic
  let time = 2 * 60 * 60 + 45 * 60 + 12; // 2h 45m 12s
  setInterval(() => {
    time--;
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;

    const hEl = document.getElementById("ps5-hours");
    if (hEl) {
      hEl.innerText = h.toString().padStart(2, "0");
      document.getElementById("ps5-minutes").innerText = m
        .toString()
        .padStart(2, "0");
      document.getElementById("ps5-seconds").innerText = s
        .toString()
        .padStart(2, "0");
    }
  }, 1000);
}

// ==========================================
// 6. NEURAL MAP & IDENTITY
// ==========================================
function initNeuralNetwork() {
  mapCanvas = document.getElementById("ops-map");
  if (!mapCanvas) return;
  mapCtx = mapCanvas.getContext("2d");

  function resizeMap() {
    const parent = mapCanvas.parentElement;
    mapCanvas.width = parent.clientWidth;
    mapCanvas.height = parent.clientHeight;
  }
  window.addEventListener("resize", resizeMap);
  resizeMap();

  animateMap();
  setInterval(triggerTransaction, 2000);
}

function triggerTransaction() {
  const loc =
    opsData.locations[Math.floor(Math.random() * opsData.locations.length)];

  activeBlasts.push({
    x: loc.x * mapCanvas.width,
    y: loc.y * mapCanvas.height,
    radius: 0,
    alpha: 1,
  });

  const feed = document.getElementById("live-feed-container");
  if (feed) {
    const item = document.createElement("div");
    item.className =
      "flex items-center justify-between p-2 border-b border-white/5 animate-fade-in-up bg-white/5 rounded mb-2";
    item.innerHTML = `
            <span class="text-[10px] text-gray-400 font-mono">REQ_${Math.floor(Math.random() * 999)}</span>
            <span class="text-[10px] text-yntra-red font-bold">${loc.name}</span>
        `;
    feed.prepend(item);
    if (feed.children.length > 5) feed.lastElementChild.remove();
  }
}

function animateMap() {
  if (!mapCtx) return;
  mapCtx.clearRect(0, 0, mapCanvas.width, mapCanvas.height);

  activeBlasts.forEach((blast, index) => {
    mapCtx.beginPath();
    mapCtx.strokeStyle = `rgba(255, 59, 48, ${blast.alpha})`;
    mapCtx.lineWidth = 1.5;
    mapCtx.arc(blast.x, blast.y, blast.radius, 0, Math.PI * 2);
    mapCtx.stroke();

    mapCtx.beginPath();
    mapCtx.strokeStyle = `rgba(255, 59, 48, ${blast.alpha * 0.3})`;
    mapCtx.moveTo(blast.x, blast.y);
    mapCtx.lineTo(mapCanvas.width / 2, mapCanvas.height / 2);
    mapCtx.stroke();

    blast.radius += 0.5;
    blast.alpha -= 0.015;

    if (blast.alpha <= 0) activeBlasts.splice(index, 1);
  });
  requestAnimationFrame(animateMap);
}

// ==========================================
// NEW FEATURES: LOGIN CHECK & AVATAR UPLOAD
// ==========================================

function initIdentitySystem() {
  const session = JSON.parse(localStorage.getItem("yntraSession"));
  const loginBtn = document.getElementById("nav-login-btn");
  const profileCard = document.getElementById("profile-card");

  // 1. Agar Session Hai (User Logged In)
  if (session) {
    // Name set karo
    if (document.getElementById("profile-name")) {
      document.getElementById("profile-name").innerText = session.name;
      const agentId = "OP-" + Math.floor(1000 + Math.random() * 9000);
      document.getElementById("profile-email").innerText = `ID: ${agentId}`;
    }

    // **LOAD SAVED AVATAR** (Agar pehle upload ki thi)
    if (session.avatar) {
      document.getElementById("user-avatar-img").src = session.avatar;
    }

    // Random Credits & Level
    if (document.getElementById("user-credits")) {
      document.getElementById("user-credits").innerText = (
        Math.floor(Math.random() * 10000) + 2000
      ).toLocaleString("en-IN");
      document.getElementById("user-level").innerText =
        Math.floor(Math.random() * 10) + 1;
    }

    // Click Event: Toggle Profile Card
    loginBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (profileCard.classList.contains("opacity-0")) {
        profileCard.classList.remove(
          "opacity-0",
          "pointer-events-none",
          "translate-x-10",
        );
      } else {
        profileCard.classList.add(
          "opacity-0",
          "pointer-events-none",
          "translate-x-10",
        );
      }
    };
  }
  // 2. Agar Session NAHI Hai (Guest User)
  else {
    // Click karne par Alert dikhao
    loginBtn.onclick = (e) => {
      e.preventDefault();
      showLoginAlert();
    };
  }

  // Close on outside click logic same rahegi...
  document.addEventListener("click", (e) => {
    if (!profileCard.contains(e.target) && !loginBtn.contains(e.target)) {
      profileCard.classList.add(
        "opacity-0",
        "pointer-events-none",
        "translate-x-10",
      );
    }
  });
}

// --- LOGIN ALERT FUNCTIONS ---
function showLoginAlert() {
  const modal = document.getElementById("login-alert-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");

  // Haptic if mobile
  if (navigator.vibrate) navigator.vibrate([50, 50, 50]);
}

function closeLoginAlert() {
  const modal = document.getElementById("login-alert-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// --- AVATAR UPLOAD FUNCTION ---
function uploadAvatar(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();

    reader.onload = function (e) {
      const imgData = e.target.result;

      // 1. Image Update UI
      document.getElementById("user-avatar-img").src = imgData;

      // 2. Save to LocalStorage (Permanent)
      const session = JSON.parse(localStorage.getItem("yntraSession"));
      if (session) {
        session.avatar = imgData;
        localStorage.setItem("yntraSession", JSON.stringify(session));

        // Success Toast/Feedback
        alert("IDENTITY UPDATED: BIOMETRICS SAVED");
      }
    };

    reader.readAsDataURL(input.files[0]);
  }
}

function terminateSession() {
  localStorage.removeItem("yntraSession");
  window.location.reload();
}
