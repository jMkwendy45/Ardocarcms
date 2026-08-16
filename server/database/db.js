const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_FILE = path.join(__dirname, 'database.json');

const defaultData = {
  users: [],
  vehicles: [],
  enquiries: [],
  importRequests: [],
  reports: [],
  favourites: []
};

class LocalDB {
  constructor() {
    this.data = defaultData;
    this.init();
  }

  init() {
    if (!fs.existsSync(__dirname)) {
      fs.mkdirSync(__dirname, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      try {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        this.data = JSON.parse(raw);
      } catch (e) {
        console.error('Error reading database file, re-initializing seed data.', e);
        this.seed();
      }
    } else {
      this.seed();
    }
  }

  save() {
    fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf8');
  }

  seed() {
    const adminPass = bcrypt.hashSync('admin123', 10);
    const dealerPass = bcrypt.hashSync('dealer123', 10);
    const customerPass = bcrypt.hashSync('customer123', 10);

    const now = new Date().toISOString();

    this.data.users = [
      {
        id: 'u-admin-1',
        name: 'Platform Owner',
        email: 'admin@ardocars.com',
        phone: '+2348012345678',
        whatsapp: '+2348012345678',
        facebook: 'ardocarsng',
        instagram: 'ardocars_official',
        password: adminPass,
        role: 'ADMIN',
        status: 'APPROVED',
        createdAt: now
      },
      {
        id: 'u-dealer-1',
        name: 'Chidi Okafor',
        email: 'dealer@autohub.com',
        phone: '+2348023456789',
        whatsapp: '+2348023456789',
        facebook: 'autohubnigeria',
        instagram: 'autohub_lagos',
        password: dealerPass,
        role: 'BUSINESS',
        status: 'APPROVED',
        businessName: 'AutoHub Nigeria Ltd',
        businessAddress: '15 Victoria Island Expressway, Lagos',
        businessDescription: 'Premium dealer specializing in clean foreign used luxury sedans and SUVs.',
        verificationStatus: 'APPROVED',
        businessLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80',
        createdAt: now
      },
      {
        id: 'u-dealer-2',
        name: 'Babatunde Raji',
        email: 'sales@driveprime.com',
        phone: '+2348034567890',
        whatsapp: '+2348034567890',
        facebook: 'driveprimemotors',
        instagram: 'driveprime_abuja',
        password: dealerPass,
        role: 'BUSINESS',
        status: 'APPROVED',
        businessName: 'DrivePrime Motors',
        businessAddress: 'Maitama District, Abuja',
        businessDescription: 'Verified automobile business providing certified pre-owned Japanese and European autos.',
        verificationStatus: 'APPROVED',
        businessLogo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150&auto=format&fit=crop&q=80',
        createdAt: now
      },
      {
        id: 'u-dealer-3',
        name: 'Emeka Vance',
        email: 'info@apexautos.ng',
        phone: '+2348045678901',
        whatsapp: '+2348045678901',
        facebook: 'apexautoslagos',
        instagram: 'apexautos_ng',
        password: dealerPass,
        role: 'BUSINESS',
        status: 'PENDING',
        businessName: 'Apex Autos Lagos',
        businessAddress: 'Ikeja, Lagos',
        businessDescription: 'Specialized dealer offering affordable Nigerian-used and Tokunbo cars.',
        verificationStatus: 'PENDING',
        businessLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
        createdAt: now
      },
      {
        id: 'u-customer-1',
        name: 'John Doe',
        email: 'john@gmail.com',
        phone: '+2348056789012',
        password: customerPass,
        role: 'CUSTOMER',
        status: 'APPROVED',
        createdAt: now
      }
    ];

    this.data.vehicles = [
      {
        id: 'v-local-1',
        businessId: 'u-dealer-1',
        listingType: 'LOCAL',
        make: 'Toyota',
        model: 'Camry XSE V6',
        year: 2021,
        price: 28000000,
        mileage: 45000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'Sedan',
        colour: 'Pearlescent White',
        location: 'Lagos',
        description: 'Super clean 2021 Toyota Camry XSE edition. Panoramic roof, red leather interior, 360-degree camera, keyless entry, duty fully paid.',
        features: ['Air Conditioning', 'Leather Interior', 'Reverse Camera', 'Sunroof', 'Navigation', 'Bluetooth', 'Keyless Entry'],
        images: [
          'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-local-2',
        businessId: 'u-dealer-2',
        listingType: 'LOCAL',
        make: 'Mercedes-Benz',
        model: 'GLE 450 4MATIC',
        year: 2022,
        price: 68000000,
        mileage: 22000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Obsidian Black',
        location: 'Abuja',
        description: 'Mint condition 2022 Mercedes-Benz GLE 450 4MATIC. Burmester premium sound, head-up display, ambient lighting, custom AMG wheels.',
        features: ['Air Conditioning', 'Leather Seats', 'Sunroof', 'Navigation', 'Parking Sensors', 'Bluetooth', 'Reverse Camera'],
        images: [
          'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-local-3',
        businessId: 'u-dealer-1',
        listingType: 'LOCAL',
        make: 'Honda',
        model: 'Accord Touring 2.0T',
        year: 2020,
        price: 22500000,
        mileage: 38000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'Sedan',
        colour: 'Still Night Pearl (Blue)',
        location: 'Lagos',
        description: 'Direct Tokunbo 2020 Honda Accord Touring 2.0T. Wireless phone charging, ventilated seats, adaptive cruise control, immaculate engine.',
        features: ['Air Conditioning', 'Leather Seats', 'Navigation', 'Bluetooth', 'Keyless Entry', 'Parking Sensors'],
        images: [
          'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: false,
        createdAt: now
      },
      {
        id: 'v-local-4',
        businessId: 'u-dealer-2',
        listingType: 'LOCAL',
        make: 'Range Rover',
        model: 'Velar P380 R-Dynamic',
        year: 2023,
        price: 85000000,
        mileage: 12000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Carpathian Grey',
        location: 'Lagos',
        description: 'Exquisite 2023 Range Rover Velar. Meridian audio system, air suspension, digital dashboard cockpit, full custom leather trims.',
        features: ['Air Conditioning', 'Leather Interior', 'Reverse Camera', 'Sunroof', 'Navigation', 'Bluetooth', 'Keyless Entry'],
        images: [
          'https://images.unsplash.com/photo-1606152421802-db97b9c7a11b?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-local-5',
        businessId: 'u-dealer-1',
        listingType: 'LOCAL',
        make: 'Lexus',
        model: 'RX 350 F Sport AWD',
        year: 2019,
        price: 32000000,
        mileage: 54000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Atomic Silver',
        location: 'Port Harcourt',
        description: 'Extremely clean 2019 Lexus RX 350 F Sport. All-wheel drive, blind spot monitor, Mark Levinson speakers, pristine leather trim.',
        features: ['Air Conditioning', 'Leather Seats', 'Sunroof', 'Reverse Camera', 'Bluetooth'],
        images: [
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: false,
        createdAt: now
      },
      {
        id: 'v-local-6',
        businessId: 'u-dealer-2',
        listingType: 'LOCAL',
        make: 'BMW',
        model: 'M4 Competition Coupe',
        year: 2022,
        price: 75000000,
        mileage: 9500,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'Coupe',
        colour: 'Isle of Man Green',
        location: 'Lagos',
        description: 'High performance 2022 BMW M4 Competition 503HP Twin-Turbo. Carbon bucket seats, Harman Kardon sound system, head-up display.',
        features: ['Carbon Fiber Bucket Seats', 'M TwinPower Turbo Engine', 'Head-Up Display', 'Harman Kardon Audio', '360 Camera'],
        images: [
          'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-local-7',
        businessId: 'u-dealer-1',
        listingType: 'LOCAL',
        make: 'Toyota',
        model: 'Land Cruiser Prado VX-L',
        year: 2022,
        price: 65000000,
        mileage: 18000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Pearl White',
        location: 'Abuja',
        description: 'Top-of-the-line 2022 Toyota Land Cruiser Prado VX-L 4.0L V6. Cool box, rear DVD entertainment, JBL audio, 7 seats.',
        features: ['JBL Sound', 'Cool Box', 'Leather Seats', 'Sunroof', 'Reverse Camera', 'Keyless Entry'],
        images: [
          'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: false,
        createdAt: now
      },
      {
        id: 'v-local-8',
        businessId: 'u-dealer-2',
        listingType: 'LOCAL',
        make: 'Tesla',
        model: 'Model 3 Long Range',
        year: 2022,
        price: 42000000,
        mileage: 15000,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Electric',
        bodyType: 'Sedan',
        colour: 'Red Multi-Coat',
        location: 'Abuja',
        description: 'Futuristic 2022 Tesla Model 3 Dual Motor Long Range. Autopilot enabled, 15-inch touch screen console, zero emissions.',
        features: ['Air Conditioning', 'Leather Seats', 'Navigation', 'Reverse Camera', 'Keyless Entry', 'Bluetooth'],
        images: [
          'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: false,
        createdAt: now
      },
      {
        id: 'v-import-1',
        businessId: 'u-admin-1',
        listingType: 'IMPORT',
        make: 'Porsche',
        model: 'Cayenne Coupe Turbo GT',
        year: 2024,
        price: 140000000,
        mileage: 0,
        condition: 'Brand New',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Crayon Grey',
        location: 'Stuttgart, Germany (Direct Shipment)',
        countryOfOrigin: 'Germany',
        importStatus: 'In Transit',
        estimatedArrival: 'Arriving Lagos Port in 5 Days',
        description: 'Platform Owner Exclusive Import: Brand New 2024 Porsche Cayenne Coupe Turbo GT. Full carbon package, Sport Chrono package, ceramic brakes.',
        features: ['Carbon Ceramic Brakes', 'Sport Chrono Package', 'Panoramic Glass', 'Burmester High-End Audio', 'Full Alcantara Trim'],
        images: [
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-import-2',
        businessId: 'u-admin-1',
        listingType: 'IMPORT',
        make: 'Ford',
        model: 'F-150 Raptor R 5.2L V8',
        year: 2023,
        price: 95000000,
        mileage: 1200,
        condition: 'Foreign Used',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'Truck',
        colour: 'Code Orange',
        location: 'Houston, USA',
        countryOfOrigin: 'USA',
        importStatus: 'Ready for Shipping',
        estimatedArrival: 'Estimated Delivery 14 Days after Order Confirmation',
        description: 'Platform Owner Exclusive Import: Supercharged V8 2023 Ford F-150 Raptor R. Fox Live Valve shocks, 37-inch all-terrain tires, Recaro sports seats.',
        features: ['Fox Racing Live Valve Shocks', 'Recaro Seats', '360 Camera', 'B&O Unleashed Audio', 'Bedliner'],
        images: [
          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      },
      {
        id: 'v-import-3',
        businessId: 'u-admin-1',
        listingType: 'IMPORT',
        make: 'Mercedes-Benz',
        model: 'G-Wagon G 63 AMG',
        year: 2024,
        price: 220000000,
        mileage: 0,
        condition: 'Brand New',
        transmission: 'Automatic',
        fuelType: 'Petrol',
        bodyType: 'SUV',
        colour: 'Manufaktur Matte Black',
        location: 'Bremerhaven, Germany',
        countryOfOrigin: 'Germany',
        importStatus: 'Ready for Shipping',
        estimatedArrival: 'Direct Air/Sea Shipment in 10 Days',
        description: 'Platform Owner Exclusive Import: Brand New 2024 Mercedes-AMG G 63 V8 Biturbo. AMG Night Package, red Nappa leather, massage seats.',
        features: ['AMG Night Package', 'Burmester 3D Surround', 'Red Nappa Leather', 'Massage Seats', 'Carbon Fiber Interior Trim'],
        images: [
          'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop&q=80'
        ],
        status: 'PUBLISHED',
        isFeatured: true,
        createdAt: now
      }
    ];

    this.data.enquiries = [];
    this.data.importRequests = [];
    this.data.reports = [];
    this.data.favourites = [];

    this.save();
  }
}

const db = new LocalDB();
module.exports = db;
