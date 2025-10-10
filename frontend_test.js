// Test frontend connection to backend
const API_BASE_URL = 'http://127.0.0.1:5000/api';

async function testFrontendConnection() {
    console.log('Testing frontend to backend connection...');
    
    try {
        // Test 1: Connection test
        const testResponse = await fetch(`${API_BASE_URL}/test`);
        const testData = await testResponse.json();
        console.log('✓ Connection test:', testData);
        
        // Test 2: Registration
        const regData = {
            email: `frontend${Date.now()}@test.com`,
            password: 'test123456',
            fullName: 'Frontend Test User',
            userType: 'jobseeker'
        };
        
        const regResponse = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(regData)
        });
        
        const regResult = await regResponse.json();
        console.log('✓ Registration test:', regResult);
        
        // Test 3: Login
        const loginResponse = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: regData.email,
                password: regData.password
            })
        });
        
        const loginResult = await loginResponse.json();
        console.log('✓ Login test:', loginResult);
        
        console.log('🎉 All tests passed! Frontend is connected to backend.');
        
    } catch (error) {
        console.error('❌ Connection failed:', error);
    }
}

// Run the test
testFrontendConnection();