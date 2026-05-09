const axios = require("axios");

const Log = async (stack, level, pkg, message) => {

  try {

    const response = await axios.post(
      "https://20.244.56.144/evaluation-service/logs",
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.ACCESS_TOKEN}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    console.log("Log Created:", response.data);

  } catch (error) {

    console.log("Logging Failed");

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }

  }

};

module.exports = Log;