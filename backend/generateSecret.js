import crypto from 'crypto';

// Generate a random secret key (64 characters)
const jwtSecret = crypto.randomBytes(64).toString('hex');
console.log('Your JWT Secret Key:');
console.log(jwtSecret);
console.log('\nCopy this into your .env file as:');
console.log(`JWT_SECRET=${jwtSecret}`);