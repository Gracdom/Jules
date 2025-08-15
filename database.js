const Database = require('better-sqlite3');

// Connect to the database. The file will be created if it doesn't exist.
// The 'verbose' option can be useful for debugging.
const db = new Database('travel.db', { verbose: console.log });

console.log('Connected to the travel.db SQLite database with better-sqlite3.');

// Function to initialize the database schema
function initializeDatabase() {
    // Use transaction for performance and data integrity
    const transaction = db.transaction(() => {
        // Create the trips table if it doesn't exist
        db.exec(`
            CREATE TABLE IF NOT EXISTS trips (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                category TEXT,
                image_url TEXT,
                base_price REAL
            )
        `);

        // Check if the table is empty before inserting initial data
        const countStmt = db.prepare('SELECT COUNT(*) as count FROM trips');
        const count = countStmt.get().count;

        if (count === 0) {
            console.log("Inserting initial trip data...");
            const insert = db.prepare('INSERT INTO trips (name, description, category, image_url, base_price) VALUES (?, ?, ?, ?, ?)');
            const trips = [
                { name: 'Riviera Maya, México', description: 'Una semana de sol, playa y diversión para ti y tus hijos.', category: 'playa', image_url: 'https://via.placeholder.com/300x200.png?text=Riviera+Maya', base_price: 1200 },
                { name: 'Disneyland, Paris', description: 'Vive la magia de Disney en un viaje inolvidable en la ciudad de las luces.', category: 'ciudad', image_url: 'https://via.placeholder.com/300x200.png?text=Disneyland+Paris', base_price: 1500 },
                { name: 'Aventura en Costa Rica', description: 'Naturaleza, tirolinas y volcanes. ¡Pura vida!', category: 'aventura', image_url: 'https://via.placeholder.com/300x200.png?text=Costa+Rica', base_price: 1800 },
                { name: 'Islas Canarias, España', description: 'Descubre las islas afortunadas con un clima perfecto todo el año.', category: 'playa', image_url: 'https://via.placeholder.com/300x200.png?text=Canarias', base_price: 900 },
                { name: 'Ruta por los Pirineos', description: 'Senderismo, rafting y paisajes de montaña espectaculares.', category: 'aventura', image_url: 'https://via.placeholder.com/300x200.png?text=Pirineos', base_price: 850 },
                { name: 'Roma y sus gladiadores', description: 'Un viaje en el tiempo para descubrir la historia del Imperio Romano.', category: 'ciudad', image_url: 'https://via.placeholder.com/300x200.png?text=Roma', base_price: 1100 }
            ];

            for (const trip of trips) {
                insert.run(trip.name, trip.description, trip.category, trip.image_url, trip.base_price);
            }
            console.log("Initial data inserted.");
        } else {
            console.log("Trips table already contains data.");
        }
    });

    transaction();
    console.log("Database initialization complete.");
}

// Run the initialization
initializeDatabase();

// Close the database connection when the process exits
process.on('exit', () => db.close());
process.on('SIGHUP', () => process.exit(128 + 1));
process.on('SIGINT', () => process.exit(128 + 2));
process.on('SIGTERM', () => process.exit(128 + 15));


module.exports = db;
