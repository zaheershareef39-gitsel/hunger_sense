import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, 'server', '.env') });

async function setup() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      multipleStatements: true
    });

    console.log('Connected to MySQL server.');

    const dbName = process.env.DB_NAME || 'hungersense';
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName};`);
    await connection.query(`USE ${dbName};`);
    console.log(`Using database: ${dbName}`);

    const schemaPath = path.join(__dirname, 'server', 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    await connection.query(schema);
    console.log('Schema applied successfully.');

    // --- SEED DATA ---
    console.log('Seeding dummy data...');
    
    // 1. Users
    await connection.query(`
      INSERT IGNORE INTO users (device_id) VALUES 
      ('bot-1'), ('bot-2'), ('bot-3')
    `);

    // 2. Crises (Multi-category seeding: Food, Water, Energy, Conflict)
    await connection.query(`
      INSERT INTO crises (device_id, type, urgency, location, description, display_name, is_anonymous) VALUES 
      ('bot-1', 'Food Shortage', 5, 'Rajasthan, India', 'Severe heatwave causing 60% loss in wheat production across western districts.', 'State Agri Dept', 0),
      ('bot-2', 'Water Crisis', 4, 'Chennai, India', 'Groundwater levels hit record lows; municipal supply limited to 2 hours every 3 days.', 'Water Board', 0),
      ('bot-3', 'Energy Crisis', 4, 'Johannesburg, South Africa', 'Major power grid failure leading to 12-hour daily load shedding, affecting food refrigeration.', 'Energy Watch', 0),
      ('bot-1', 'Conflict Alert', 5, 'Sudan Border, Africa', 'Ongoing clashes preventing aid convoys from reaching displaced population centers.', 'International Relief', 0),
      ('bot-2', 'Food Insecurity', 3, 'Jakarta, Indonesia', 'Rising prices of rice and essential grains creating hardship for urban poor.', 'Consumer Forum', 0),
      ('bot-3', 'Water Contamination', 5, 'Dhaka, Bangladesh', 'Monsoon flooding has contaminated 30% of the citys tube wells with saline water.', 'Health Ministry', 0),
      ('bot-1', 'Energy Shortage', 3, 'Kiev, Ukraine', 'Fuel shortages affecting logistics and transportation of seasonal agricultural produce.', 'Logistics Hub', 0),
      ('bot-2', 'Conflict Displacement', 4, 'Myanmar Border, Asia', 'Fleeing families requiring urgent specialized nutritional support for infants.', 'Border NGO', 0)
    `);

    // 3. Donations
    await connection.query(`
      INSERT INTO donations (device_id, item_name, qty_label, qty_value, city, type, tag) VALUES 
      ('bot-1', '🍜 Cooked Meals', 'Feeds 50+', 55, 'Mumbai', 'donation', 'Cooked Meal'),
      ('bot-2', '🥦 Fresh Veggies', 'Feeds 15-50', 30, 'Delhi', 'donation', 'Raw Veggies'),
      ('bot-3', '🍞 Packaged Breads', 'Feeds 5-15', 12, 'Bangalore', 'donation', 'Packaged Food'),
      ('bot-1', '🎂 Event Surplus', 'Feeds 50+', 100, 'Mumbai', 'donation', 'Event Surplus'),
      ('bot-2', '🙏 REQUEST: Urgent Rice', 'Urgent', 5, 'Chennai', 'request', 'Request')
    `);

    console.log('Seeding completed successfully.');
    await connection.end();
  } catch (err) {
    console.error('Setup failed:', err);
    process.exit(1);
  }
}

setup();
