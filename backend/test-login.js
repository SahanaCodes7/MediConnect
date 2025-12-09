/**
 * Quick test script to verify password hashing and comparison
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const User = require('./src/models/User');

async function testLogin() {
  try {
    await connectDB();
    console.log('✓ Connected to MongoDB');

    // Find the test doctor
    const testEmail = 'sarah.johnson@clinic.com';
    const testPassword = 'doctor123';

    const user = await User.findOne({ email: testEmail });
    
    if (!user) {
      console.error('❌ User not found:', testEmail);
      process.exit(1);
    }

    console.log('✓ User found:', user.email);
    console.log('  - Role:', user.role);
    console.log('  - Hashed password in DB:', user.password.substring(0, 20) + '...');

    // Test password comparison
    const isMatch = await bcrypt.compare(testPassword, user.password);
    
    console.log('\n📝 Password Comparison Test:');
    console.log('  - Entered password:', testPassword);
    console.log('  - Match result:', isMatch ? '✓ TRUE' : '✗ FALSE');

    if (isMatch) {
      console.log('\n✅ Login should work! Password matches.');
    } else {
      console.log('\n❌ Login will fail! Password does not match.');
      console.log('\nTrying to re-hash the correct password:');
      const freshHash = await bcrypt.hash(testPassword, 10);
      console.log('  - Fresh hash:', freshHash.substring(0, 20) + '...');
    }

    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

testLogin();
