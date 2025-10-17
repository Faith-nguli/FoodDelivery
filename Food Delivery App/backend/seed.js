// const mongoose = require('mongoose');
// const connectDB = require('./config/db');
// const Restaurant = require('./models/Restaurant.js');
// const MenuItem = require('./models/MenuItem');
// require('dotenv').config();

// (async () => {
//   try {
//     await connectDB();

//     // Clear existing data
//     await Restaurant.deleteMany({});
//     await MenuItem.deleteMany({});

//     // Create restaurants
//     const r1 = await Restaurant.create({
//       name: "Mama's Kitchen",
//       cuisine: 'Kenyan',
//       rating: 4.6,
//       deliveryTimeMin: 30,
//       description: 'Home-cooked Kenyan meals',
//     });

//     const r2 = await Restaurant.create({
//       name: 'Pasta Palace',
//       cuisine: 'Italian',
//       rating: 4.4,
//       deliveryTimeMin: 25,
//       description: 'Pasta & more',
//     });

//     // Create menu items
//     await MenuItem.create([
//       {
//         name: 'Grilled Chicken',
//         description: 'Served with ugali',
//         price: 600,
//         restaurant: r1._id,
//       },
//       {
//         name: 'Beef Stew',
//         description: 'Spicy beef stew',
//         price: 700,
//         restaurant: r1._id,
//       },
//       {
//         name: 'Spaghetti Carbonara',
//         description: 'Creamy carbonara pasta',
//         price: 450,
//         restaurant: r2._id,
//       },
//     ]);

//     console.log('✅ Database seeded successfully!');
//     process.exit(0);
//   } catch (err) {
//     console.error('❌ Error seeding database:', err);
//     process.exit(1);
//   }
// })();
