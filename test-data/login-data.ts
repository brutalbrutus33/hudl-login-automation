const email = process.env.HUDL_TEST_EMAIL;
const password = process.env.HUDL_TEST_PASSWORD;

if (!email || !password) {
    throw new Error('Missing Hudl test credentials');
}

export const loginCredentials = {
    email,
    password
}