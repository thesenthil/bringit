import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import CategoryModel from './models/category.model.js';
import ProductModel from './models/product.model.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/blinkit-clone');
        console.log('Connected to MongoDB');

        // Clear existing data
        await CategoryModel.deleteMany({});
        await ProductModel.deleteMany({});
        console.log('Cleared existing categories and products');

        // Read mock data
        const dataPath = path.join(__dirname, '../web/src/lib/data/layout.json');
        const rawData = fs.readFileSync(dataPath, 'utf8');
        const layoutData = JSON.parse(rawData);

        // We will mock some categories first
        const categoriesData = [
            { name: "Vegetables & Fruits", image: "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1700735371138-2" },
            { name: "Dairy & Breakfast", image: "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1700735371138-3" },
            { name: "Munchies", image: "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1700735371138-4" },
            { name: "Cold Drinks & Juices", image: "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1700735371138-5" },
            { name: "Instant & Frozen Food", image: "https://cdn.grofers.com/app/images/category/cms_images/rc-upload-1700735371138-6" }
        ];

        const insertedCategories = await CategoryModel.insertMany(categoriesData);
        console.log(`Inserted ${insertedCategories.length} categories`);

        const catMap = insertedCategories.map(c => c._id);

        // Extract products from layout.json (type 77)
        let productCount = 0;
        for (const section of layoutData) {
            if (section.type === 77 && section.objects) {
                for (const obj of section.objects) {
                    if (obj.data && obj.data.products) {
                        for (const productArray of obj.data.products) {
                            for (const p of productArray) {
                                if (p.name) {
                                    const randCatId = catMap[Math.floor(Math.random() * catMap.length)];
            
                                    await ProductModel.create({
                                        name: p.name,
                                        image: [p.image_url],
                                        category: [randCatId],
                                        unit: p.unit,
                                        stock: 100,
                                        price: p.price,
                                        discount: p.discount || 0,
                                        description: p.name,
                                        publish: true
                                    });
                                    productCount++;
                                }
                            }
                        }
                    }
                }
            }
        }

        console.log(`Successfully seeded ${productCount} products!`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
