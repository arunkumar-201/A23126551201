const axios = require("axios");
require("dotenv").config();

axios
  .get(
    "http://4.224.186.213/evaluation-service/vehicles",
    {
      headers: {
        Authorization: `Bearer ${process.env.ACCESS_TOKEN}`
      }
    }
  )
  .then((res) => {
    console.log(JSON.stringify(res.data, null, 2));
  })
  .catch((err) => {
    console.log(
      err.response?.status,
      err.response?.data || err.message
    );
  });