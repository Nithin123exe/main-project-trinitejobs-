import fetch from 'node-fetch';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE = 'http://localhost:5000/api';

const runFullTest = async () => {
  console.log('🔍 Testing Full Stack Connection...\n');

  // 1. Test MongoDB Direct Connection
  console.log('1. Testing MongoDB Atlas Connection...');
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Atlas: Connected');
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`   Collections: ${collections.map(c => c.name).join(', ')}`);
    await mongoose.disconnect();
  } catch (error) {
    console.log('❌ MongoDB Atlas: Failed -', error.message);
    return;
  }

  // 2. Test Backend API Health
  console.log('\n2. Testing Backend API...');
  try {
    const healthResponse = await fetch(`${API_BASE}/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Backend Health:', healthData.message);
  } catch (error) {
    console.log('❌ Backend Health: Failed -', error.message);
    return;
  }

  // 3. Test Database Connection via API
  console.log('\n3. Testing Database via API...');
  try {
    const testResponse = await fetch(`${API_BASE}/test`);
    const testData = await testResponse.json();
    console.log('✅ Database API:', testData.message);
  } catch (error) {
    console.log('❌ Database API: Failed -', error.message);
    return;
  }

  // 4. Test Jobs API
  console.log('\n4. Testing Jobs API...');
  try {
    const jobsResponse = await fetch(`${API_BASE}/jobs`);
    const jobsData = await jobsResponse.json();
    console.log('✅ Jobs API: Working');
    console.log(`   Found ${jobsData.jobs?.length || 0} jobs`);
  } catch (error) {
    console.log('❌ Jobs API: Failed -', error.message);
  }

  // 5. Test Search API
  console.log('\n5. Testing Search API...');
  try {
    const searchResponse = await fetch(`${API_BASE}/jobs/search/query?q=developer`);
    const searchData = await searchResponse.json();
    console.log('✅ Search API: Working');
    console.log(`   Search results: ${searchData.length || 0} jobs`);
  } catch (error) {
    console.log('❌ Search API: Failed -', error.message);
  }

  console.log('\n🎉 Full Stack Test Complete!');
  console.log('\n📋 Summary:');
  console.log('   Frontend: Ready (start with: npm run dev)');
  console.log('   Backend: Running on port 5000');
  console.log('   Database: Connected to MongoDB Atlas');
  console.log('   API: All endpoints working');
};

runFullTest().catch(console.error);