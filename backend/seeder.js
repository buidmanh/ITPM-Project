import mongoose from "mongoose";
import dotenv from "dotenv";
import Service from "./src/models/Service.js"; // Đảm bảo đường dẫn đúng

dotenv.config();

const services = [
  {
    Service_ID: "001",
    Service_name: "Oil Change",
    Description: "Lubricate engine components, reduce friction, prevent overheating.",
    Price: "1 000 000 VND",
    price_value: 1000000
  },
  {
    Service_ID: "002",
    Service_name: "Flat Tires",
    Description: "On-the-spot flat tire repairs or replacements.",
    Price: "150 000 VND",
    price_value: 150000
  },
  {
    Service_ID: "003",
    Service_name: "Car Wash",
    Description: "Protect paint, clean undercarriage, apply wax.",
    Price: "200 000 VND",
    price_value: 200000
  },
  {
    Service_ID: "004",
    Service_name: "Deep Clean",
    Description: "Interior shampooing, dashboard detailing, exterior polishing.",
    Price: "500 000 VND",
    price_value: 500000
  },
  {
    Service_ID: "006",
    Service_name: "Engine Maintenance",
    Description: "Fluid checks, belts inspection, addressing warning lights.",
    Price: "2 500 000 VND",
    price_value: 2500000
  },
  {
    Service_ID: "007",
    Service_name: "Tires Change",
    Description: "Replace tires for safety and performance.",
    Price: "1 500 000 VND",
    price_value: 1500000
  },
  {
    Service_ID: "008",
    Service_name: "Battery Maintenance",
    Description: "Inspect corrosion, clean terminals, check fluid levels.",
    Price: "800 000 VND",
    price_value: 800000
  },
  {
    Service_ID: "009",
    Service_name: "Air Filter",
    Description: "Keep debris out of engine, ensure optimal airflow.",
    Price: "1 200 000 VND",
    price_value: 1200000
  }
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Xóa dữ liệu cũ để tránh trùng lặp
    await Service.deleteMany();

    await Service.insertMany(services);

    console.log("Data Imported Successfully!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();