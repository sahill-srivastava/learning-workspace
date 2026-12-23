import express from "express";
import { loadEnvFile } from "process";

export const app = express();
loadEnvFile(".env")
