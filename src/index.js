import 'dotenv/config';
import connectDatabase from "../database/data.js";

async function main() {
    await connectDatabase(process.env.USERDATABASE, process.env.PASSWORDDATABASE);
}

main();