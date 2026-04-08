import pg from 'pg';
import fs from 'fs';

const passwords = [
  "enriquez4",
  "enriquez4's Project",
  "enriquez4's Project "
];

async function run() {
  for (const pwd of passwords) {
    const client = new pg.Client({
      host: 'db.mfdistbdlddxecfdgsxx.supabase.co',
      port: 5432,
      user: 'postgres',
      password: pwd,
      database: 'postgres',
      ssl: { rejectUnauthorized: false }
    });
    
    try {
      await client.connect();
      console.log(`Successfully connected!`);
      
      try {
        console.log("Executing supabase_setup.sql...");
        const setupSql = fs.readFileSync('supabase_setup.sql', 'utf8');
        await client.query(setupSql);
        
        console.log("Executing migration_users.sql...");
        const authSql = fs.readFileSync('migration_users.sql', 'utf8');
        await client.query(authSql);
        
        console.log("MIGRATIONS APPLIED SUCCESSFULLY!");
        process.exit(0);
      } catch (err) {
        console.error("SQL EXECUTION FAILED:");
        console.error(err);
        process.exit(1);
      }
    } catch (err) {
      console.log(`Connection failed for pwd... trying next.`);
    }
  }
}

run();
