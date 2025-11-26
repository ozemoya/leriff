#!/usr/bin/env node
const bcrypt = require('bcrypt');
const { MongoClient } = require('mongodb');

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/leriffdb';
  const client = new MongoClient(uri);
  const email = process.env.TEST_USER_EMAIL || 'myleskmiller@gmail.com';
  const password = process.env.TEST_USER_PASSWORD || 'password123';
  try {
    await client.connect();
    const db = client.db();
    const users = db.collection('users');
    const existing = await users.findOne({ email });
    if (existing) {
      console.log('user already exists:', existing._id.toString());
      return;
    }
    const hashed = await bcrypt.hash(password, 10);
    const res = await users.insertOne({
      email,
      name: 'Myles Miller',
      hashedPassword: hashed,
      createdAt: new Date(),
    });
    console.log('inserted id:', res.insertedId.toString());
    const user = await users.findOne({ email });
    console.log('stored user:', { id: user._id.toString(), email: user.email, name: user.name, hasHashed: !!user.hashedPassword });
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

main();
