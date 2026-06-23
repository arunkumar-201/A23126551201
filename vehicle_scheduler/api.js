const axios = require("axios");
require("dotenv").config();

const BASE_URL = process.env.BASE_URL;
const TOKEN = process.env.ACCESS_TOKEN;

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  "Content-Type": "application/json"
};

async function getDepots() {
  const response = await axios.get(
    `${BASE_URL}/depots`,
    { headers }
  );

  return response.data;
}

async function getVehicles() {
  const response = await axios.get(
    `${BASE_URL}/vehicles`,
    { headers }
  );

  return response.data;
}

module.exports = {
  getDepots,
  getVehicles
};