const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./backend/models/User');

dotenv.config({ path: './backend/.env' });

mongoose.connect(process.env.MONGODB_URI);

const importData = async () => {
  try {
    await User.deleteMany();

    const users = [
      {
        name: 'Amit Kumar',
        email: 'officer@intellicredit.in',
        password: 'password123',
        role: 'Loan Officer'
      },
      {
        name: 'Priya Sharma',
        email: 'analyst@intellicredit.in',
        password: 'password123',
        role: 'Risk Analyst'
      },
      {
        name: 'Sanjai Ramesh',
        email: 'manager@intellicredit.in',
        password: 'password123',
        role: 'Credit Manager'
      },
      {
        name: 'Vikram Singh',
        email: 'committee@intellicredit.in',
        password: 'password123',
        role: 'Credit Committee'
      }
    ];

    await User.create(users);

    console.log('Data Imported!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
