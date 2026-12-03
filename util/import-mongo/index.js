require('dotenv').config();
const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

const url = process.env.MONGO_URL || 'mongodb://localhost:27017';
const dbName = 'secondChance';
const collectionName = 'secondChanceItems';

async function main() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');
    const collection = client.db(dbName).collection(collectionName);
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'secondChance_items.json'), 'utf8'));
    await collection.deleteMany({});
    const result = await collection.insertMany(data);
    console.log(`Inserted ${result.insertedCount} documents into ${dbName}.${collectionName}`);
  } catch (e) {
    console.error('Import failed:', e.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}
main();
