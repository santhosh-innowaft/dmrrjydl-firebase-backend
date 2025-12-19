import dotenv from 'dotenv';
import { PageCode } from '../models/PageCode.js';
import { firebaseConnection } from '../config/firebaseConnection.js';

dotenv.config();

const pageCodes = [
    { code: 'cse' },
    { code: 'ece' },
    { code: 'general' },
    { code: 'mech' },
    { code: 'engineering' },
    { code: 'lms' },
    { code: 'cs' },
    { code: 'pd' },
    { code: 'science' },
    { code: 'civil' },
    { code: 'auto' },
    { code: 'eee' },
    { code: 'bio' },
    { code: 'metal' },
    { code: 'polycet' },
    { code: 'olr' },
    { code: 'onp' },
    { code: 'ejournals' },
    { code: 'emagazines' },
    { code: 'ebooks' }
];

const seedPageCodes = async () => {
    try {
        // Initialize Firebase
        await firebaseConnection();
        console.log('Firebase initialized');
        
        // Clear existing page codes (optional - remove if you want to keep existing)
        const deleteResult = await PageCode.deleteMany({});
        console.log(`Cleared ${deleteResult.deletedCount} existing page codes`);
        
        let createdCount = 0;
        let skippedCount = 0;
        
        // Insert page codes one by one (check if exists first)
        for (const pageCodeData of pageCodes) {
            try {
                // Check if page code already exists
                const existing = await PageCode.findOne({ code: pageCodeData.code });
                
                if (existing) {
                    console.log(`⏭️  Page code '${pageCodeData.code}' already exists, skipping...`);
                    skippedCount++;
                } else {
                    // Create new page code
                    const created = await PageCode.create(pageCodeData);
                    console.log(`✅ Created page code: ${created.code} (ID: ${created.id})`);
                    createdCount++;
                }
            } catch (error) {
                console.error(`❌ Error creating page code '${pageCodeData.code}':`, error.message);
            }
        }
        
        console.log('\n📊 Summary:');
        console.log(`   Created: ${createdCount}`);
        console.log(`   Skipped: ${skippedCount}`);
        console.log(`   Total: ${pageCodes.length}`);
        console.log(`\n✅ Successfully seeded page codes!`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding page codes:', error);
        process.exit(1);
    }
};

seedPageCodes();

