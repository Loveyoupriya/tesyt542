const mongoose = require('mongoose');

async function check() {
    await mongoose.connect('mongodb://localhost:27017/newsplatform');
    const user = await mongoose.connection.collection('users').findOne({ email: 'admin@news.com' });
    console.log('User found:', user ? 'Yes' : 'No');
    if (user) {
        console.log('Role:', user.role);
        console.log('Email:', user.email);
    }
    await mongoose.disconnect();
}

check();
