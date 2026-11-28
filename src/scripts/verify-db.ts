import mongoose from 'mongoose';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { connectToDatabase } from '../config/db';

dotenv.config();

const publicDir = 'c:/Users/Admin/Desktop/Kochuvila Agencies/frontend/public';

async function verifyDbProducts() {
  await connectToDatabase();
  console.log('Connected to MongoDB');

  const db = mongoose.connection.db;
  if (!db) {
    console.error('No database object');
    process.exit(1);
  }

  const products = await db.collection('products').find({}).toArray();
  console.log(`Found ${products.length} products in MongoDB.`);

  let missingCount = 0;
  let emptyCount = 0;
  let validProductsCount = 0;

  for (const p of products) {
    if (!p.images || p.images.length === 0) {
      console.log(`EMPTY images: [${p.brand}] ${p.name}`);
      emptyCount++;
      continue;
    }

    let hasIssue = false;
    for (const img of p.images) {
      if (!img.startsWith('/products/')) {
        console.log(`NON-PRODUCT image: [${p.brand}] ${p.name} -> ${img}`);
        missingCount++;
        hasIssue = true;
      } else {
        const full = path.join(publicDir, img);
        if (!fs.existsSync(full)) {
          console.log(`MISSING on disk: [${p.brand}] ${p.name} -> ${img}`);
          missingCount++;
          hasIssue = true;
        }
      }
    }

    if (!hasIssue) {
      validProductsCount++;
    }
  }

  console.log('\n--- DB VERIFICATION SUMMARY ---');
  console.log(`Total Products: ${products.length}`);
  console.log(`Valid Products (100% images exist on disk): ${validProductsCount}`);
  console.log(`Products with 0 images: ${emptyCount}`);
  console.log(`Missing or invalid images count: ${missingCount}`);

  await mongoose.disconnect();
  process.exit(0);
}

verifyDbProducts().catch((err) => {
  console.error(err);
  process.exit(1);
});
