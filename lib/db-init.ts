import pool from './db';

export async function initDatabase() {
  const client = await pool.connect();
  try {
    // Check if users table exists
    const tableExists = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `);

    if (!tableExists.rows[0].exists) {
      // Create users table if it doesn't exist
      await client.query(`
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          email VARCHAR(255) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          name VARCHAR(255),
          role VARCHAR(50) DEFAULT 'silver' CHECK (role IN ('admin', 'gold', 'silver', 'platinum')),
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('Users table created successfully');
    } else {
      // Table exists, check and update role column if needed
      const roleColumnExists = await client.query(`
        SELECT EXISTS (
          SELECT FROM information_schema.columns 
          WHERE table_name = 'users' AND column_name = 'role'
        );
      `);

      if (!roleColumnExists.rows[0].exists) {
        // Add role column if it doesn't exist
        await client.query(`
          ALTER TABLE users ADD COLUMN role VARCHAR(50) DEFAULT 'silver';
          ALTER TABLE users ADD CONSTRAINT users_role_check 
          CHECK (role IN ('admin', 'gold', 'silver', 'platinum'));
        `);
        console.log('Role column added successfully');
      } else {
        // Update constraint if it exists
        try {
          await client.query(`ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;`);
          await client.query(`
            ALTER TABLE users ADD CONSTRAINT users_role_check 
            CHECK (role IN ('admin', 'gold', 'silver', 'platinum'));
          `);
          await client.query(`ALTER TABLE users ALTER COLUMN role SET DEFAULT 'silver';`);
          console.log('Role constraint updated successfully');
        } catch (constraintError: any) {
          // Constraint might already exist with correct values, that's okay
          if (!constraintError.message.includes('already exists')) {
            throw constraintError;
          }
        }
      }
    }
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  } finally {
    client.release();
  }
}
