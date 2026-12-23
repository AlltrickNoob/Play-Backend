import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import dotenv from 'dotenv';
import { DB_NAME } from './constants.js';
import mongoose from 'mongoose';
import connectDB from './db/index.js';

dotenv.config({
    path: './.env'
})

connectDB();