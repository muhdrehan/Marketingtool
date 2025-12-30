const axios = require("axios");

async function createCampaign(adText) {
  const url = `https://graph.facebook.com/v18.0/${process.env.AD_ACCOUNT_ID}/campaigns`;

  const payload = {
    name: "Mental Health Awareness Campaign",
    objective: "OUTCOME_AWARENESS",
    status: "PAUSED",
    access_token: process.env.META_ACCESS_TOKEN
  };

  await axios.post(url, payload);
}

module.exports = { createCampaign };
