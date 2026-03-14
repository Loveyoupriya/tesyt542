const bcrypt = require('bcryptjs');

async function test() {
    const password = 'admin123';
    const hash = await bcrypt.hash(password, 12);
    console.log('Hash generated:', hash);
    const isValid = await bcrypt.compare(password, hash);
    console.log('Is valid:', isValid);
}

test();
