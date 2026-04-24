const allProductsData = {
  allProductsData: [
    {
      id: 1,
      discount: 50,
      img: "/assets/flash-deals/flash-1.png",
      name: "Hp Laptop",
      price: 81000,
      feature: {
        processor: "Intel Core i7",
        ram: "16GB DDR4",
        storage: "512GB SSD",
        screenSize: "15.6-inch Full HD",
        batteryLife: "8 hours"
      },
      desc: "High-performance laptop suitable for work and gaming."
    },
    {
      id: 2,
      discount: 40,
      img: "/assets/flash-deals/flash-2.png",
      name: "Smart Watch",
      price: 20000,
      feature: {
        display: "1.4-inch AMOLED",
        batteryLife: "7 days",
        connectivity: "Bluetooth 5.0",
        waterproof: "Yes (IP68)",
        sensors: "Heart Rate, SpO2, Sleep Tracking"
      },
      desc: "Stylish smartwatch with fitness tracking and long battery life."
    },
    {
      id: 3,
      discount: 40,
      img: "/assets/flash-deals/flash-3.png",
      name: "Smart Mobile Black",
      price: 200000,
      feature: {
        processor: "Snapdragon 8 Gen 2",
        ram: "12GB",
        storage: "256GB",
        camera: "108MP + 12MP + 5MP",
        battery: "5000mAh with fast charging"
      },
      desc: "Premium smartphone with high-end features and a powerful camera."
    },
    {
      id: 4,
      discount: 40,
      img: "/assets/flash-deals/flash-4.png",
      name: "Smart Watch Black",
      price: 50000,
      feature: {
        display: "1.6-inch AMOLED",
        batteryLife: "10 days",
        fitnessTracking: "Yes",
        waterproof: "Yes (IP68)",
        sensors: "ECG, Sleep Monitoring"
      },
      desc: "Advanced smartwatch with health and fitness tracking."
    },
    {
      id: 5,
      discount: 50,
      img: "/assets/flash-deals/flash-5.png",
      name: "Glasses",
      price: 10000,
      feature: {
        frameMaterial: "Titanium",
        lensType: "Anti-glare, UV Protection",
        weight: "30g",
        style: "Modern Classic"
      },
      desc: "Stylish and lightweight glasses with UV protection."
    },
    {
      id: 6,
      discount: 50,
      img: "/assets/flash-deals/flash-6.png",
      name: "Smart Glasses",
      price: 100000,
      feature: {
        display: "Augmented Reality",
        connectivity: "Wi-Fi, Bluetooth",
        batteryLife: "6 hours",
        voiceControl: "Yes",
        camera: "8MP"
      },
      desc: "Smart glasses with AR capabilities and built-in camera."
    },
    {
      id: 7,
      discount: 30,
      img: "/assets/shop-items/shops-1.png",
      name: "Apple Earphones",
      price: 1800,
      feature: {
        type: "Wireless Bluetooth",
        batteryLife: "24 hours",
        noiseCancellation: "Active",
        chargingTime: "1 hour",
        waterResistant: "Yes (IPX5)"
      },
      desc: "High-quality wireless earphones with noise cancellation."
    },
    {
      id: 9,
      discount: 40,
      img: "/assets/shop-items/shops-2.png",
      name: "Mobile ",
      price: 200000,
      feature: {
        processor: "Snapdragon 8 Gen 2",
        ram: "12GB",
        storage: "256GB",
        camera: "108MP + 12MP + 5MP",
        battery: "5000mAh with fast charging"
      },
      desc: "Premium smartphone with high-end features and a powerful camera."
    },
    {
      id: 10,
      discount: 35,
      img: "/assets/shop-items/shops-3.png",
      name: "Mechanical Keyboard",
      price: 12000,
      feature: {
        switchType: "Cherry MX Red",
        backlight: "RGB",
        connectivity: "Wired",
        keycaps: "PBT Double-shot",
        antiGhosting: "Yes"
      },
      desc: "Durable mechanical keyboard with customizable RGB lighting."
    },
    {
      id: 11,
      discount: 20,
      img: "/assets/shop-items/shops-4.png",
      name: "Wireless Charger",
      price: 3000,
      feature: {
        powerOutput: "15W",
        compatibility: "Qi-enabled devices",
        material: "Aluminum",
        ledIndicator: "Yes",
        overheatProtection: "Yes"
      },
      desc: "Fast wireless charger with overheating protection."
    },
    {
      id: 12,
      discount: 30,
      img: "/assets/shop-items/shops-5.png",
      name: "Portable Speaker",
      price: 7500,
      feature: {
        powerOutput: "20W",
        batteryLife: "12 hours",
        connectivity: "Bluetooth 5.1",
        waterproof: "Yes (IPX7)",
        voiceAssistant: "Yes"
      },
      desc: "Compact and powerful Bluetooth speaker with deep bass."
    },
    {
      id: 13,
      discount: 20,
      img: "/assets/shop-items/shops-7.png",
      name: "Redmi Phone",
      price: 40000,
      feature: {
        processor: "Octa-core Snapdragon 870",
        display: "6.5-inch AMOLED, 120Hz",
        battery: "5000mAh",
        camera: "108MP + 8MP + 5MP Triple Camera",
        connectivity: "5G, Wi-Fi 6, Bluetooth 5.2"
      },
      desc: "Feature-rich smartphone with a powerful processor and long battery life."
    },
    {
      id: 14,
      discount: 5,
      img: "/assets/shop-items/shops-8.png",
      name: "Xeats Bluetooth Earphones",
      price: 6000,
      feature: {
        batteryLife: "8 hours",
        waterproof: "Yes (IPX5)",
        connectivity: "Bluetooth 5.0",
        noiseCancellation: "Passive",
        chargingType: "USB-C Fast Charging"
      },
      desc: "Comfortable and high-quality Bluetooth earphones."
    },
    {
      id: 15,
      discount: 10,
      img: "/assets/shop-items/shops-9.png",
      name: "AirPods",
      price: 12000,
      feature: {
        batteryLife: "24 hours with case",
        connectivity: "Bluetooth 5.2",
        noiseCancellation: "Active",
        waterproof: "Yes (IPX4)",
        chargingType: "Wireless & USB-C"
      },
      desc: "Premium AirPods with superior sound quality."
    },
    {
      id: 16,
      discount: 2,
      img: "/assets/shop-items/shops-10.jpeg",
      name: "iPad",
      price: 55999,
      feature: {
        display: "10.2-inch Retina",
        processor: "A14 Bionic Chip",
        battery: "Up to 10 hours",
        connectivity: "Wi-Fi + LTE",
        stylusSupport: "Apple Pencil (2nd Gen)"
      },
      desc: "Powerful tablet with a stunning display and Apple Pencil support."
    }
  ]
};

export default allProductsData;
