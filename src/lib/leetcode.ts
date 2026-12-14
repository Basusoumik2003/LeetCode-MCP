import axios from "axios";
import { env } from "../config/env.js";

export const leetcode = axios.create({
  baseURL: "https://leetcode.com/graphql",
  timeout: env.HTTP_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});
