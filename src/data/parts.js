// src/data/parts.js

export const partsDatabase = [

  // ================= CPUs =================
  { id: 1, type: "cpu", name: "Intel Core i3-12100F", price: 9000, socket: "LGA1700", wattage: 60, score: 45 },
  { id: 2, type: "cpu", name: "Intel Core i5-12400F", price: 14000, socket: "LGA1700", wattage: 65, score: 60 },
  { id: 3, type: "cpu", name: "Intel Core i5-13600K", price: 28000, socket: "LGA1700", wattage: 125, score: 85 },
  { id: 4, type: "cpu", name: "Intel Core i7-13700K", price: 39000, socket: "LGA1700", wattage: 200, score: 92 },
  { id: 5, type: "cpu", name: "Intel Core i9-14900K", price: 54000, socket: "LGA1700", wattage: 253, score: 99 },

  { id: 6, type: "cpu", name: "AMD Ryzen 5 5600", price: 12000, socket: "AM4", wattage: 65, score: 58 },
  { id: 7, type: "cpu", name: "AMD Ryzen 7 5700X", price: 18000, socket: "AM4", wattage: 65, score: 70 },
  { id: 8, type: "cpu", name: "AMD Ryzen 5 7600", price: 21000, socket: "AM5", wattage: 65, score: 75 },
  { id: 9, type: "cpu", name: "AMD Ryzen 7 7800X3D", price: 36000, socket: "AM5", wattage: 120, score: 95 },
  { id: 10, type: "cpu", name: "AMD Ryzen 9 7900X", price: 43000, socket: "AM5", wattage: 170, score: 97 },


  // ================= MOTHERBOARDS =================
  { id: 101, type: "motherboard", name: "MSI PRO B660M", price: 11000, socket: "LGA1700", ramType: "DDR4", wattage: 35 },
  { id: 102, type: "motherboard", name: "MSI MAG Z790 TOMAHAWK", price: 26000, socket: "LGA1700", ramType: "DDR5", wattage: 40 },
  { id: 103, type: "motherboard", name: "ASUS TUF B760-PLUS", price: 19000, socket: "LGA1700", ramType: "DDR5", wattage: 40 },

  { id: 104, type: "motherboard", name: "Gigabyte B450 AORUS", price: 8000, socket: "AM4", ramType: "DDR4", wattage: 35 },
  { id: 105, type: "motherboard", name: "MSI B550M PRO-VDH", price: 10000, socket: "AM4", ramType: "DDR4", wattage: 35 },

  { id: 106, type: "motherboard", name: "ASUS ROG Strix B650E-F", price: 24000, socket: "AM5", ramType: "DDR5", wattage: 40 },
  { id: 107, type: "motherboard", name: "Gigabyte X670 AORUS Elite", price: 32000, socket: "AM5", ramType: "DDR5", wattage: 45 },


  // ================= GPUs =================
  { id: 201, type: "gpu", name: "NVIDIA GTX 1660 Super", price: 18000, wattage: 125, score: 50 },
  { id: 202, type: "gpu", name: "NVIDIA RTX 3060", price: 25000, wattage: 170, score: 65 },
  { id: 203, type: "gpu", name: "NVIDIA RTX 4060", price: 30000, wattage: 115, score: 70 },
  { id: 204, type: "gpu", name: "NVIDIA RTX 4070", price: 58000, wattage: 200, score: 80 },
  { id: 205, type: "gpu", name: "NVIDIA RTX 4080", price: 105000, wattage: 320, score: 95 },
  { id: 206, type: "gpu", name: "NVIDIA RTX 4090", price: 180000, wattage: 450, score: 100 },

  { id: 207, type: "gpu", name: "AMD RX 6600", price: 20000, wattage: 132, score: 60 },
  { id: 208, type: "gpu", name: "AMD RX 7600", price: 26000, wattage: 165, score: 68 },
  { id: 209, type: "gpu", name: "AMD RX 7800 XT", price: 52000, wattage: 263, score: 78 },
  { id: 210, type: "gpu", name: "AMD RX 7900 XTX", price: 95000, wattage: 355, score: 96 },


  // ================= RAM =================
  { id: 301, type: "ram", name: "8GB DDR4 3200MHz", price: 2000, ramType: "DDR4", wattage: 6 },
  { id: 302, type: "ram", name: "16GB (2x8GB) DDR4 3200MHz", price: 4500, ramType: "DDR4", wattage: 8 },
  { id: 303, type: "ram", name: "32GB (2x16GB) DDR4 3600MHz", price: 8500, ramType: "DDR4", wattage: 10 },

  { id: 304, type: "ram", name: "16GB (2x8GB) DDR5 5200MHz", price: 7000, ramType: "DDR5", wattage: 8 },
  { id: 305, type: "ram", name: "32GB (2x16GB) DDR5 6000MHz", price: 10500, ramType: "DDR5", wattage: 10 },
  { id: 306, type: "ram", name: "64GB (2x32GB) DDR5 6000MHz", price: 20000, ramType: "DDR5", wattage: 12 },


  // ================= PSUs =================
  { id: 401, type: "psu", name: "Corsair CV550 (550W)", price: 4000, maxWattage: 550 },
  { id: 402, type: "psu", name: "EVGA 600 W1 (600W)", price: 4500, maxWattage: 600 },
  { id: 403, type: "psu", name: "Cooler Master 750W Gold", price: 9000, maxWattage: 750 },
  { id: 404, type: "psu", name: "Corsair RM850x (850W)", price: 12000, maxWattage: 850 },
  { id: 405, type: "psu", name: "Seasonic 1000W Platinum", price: 18000, maxWattage: 1000 },
];

export const fetchParts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(partsDatabase);
    }, 800);
  });
};