const express = require("express");
const router = express.Router();

const { validateContent } = require("../services/compliance");
const { createCampaign } = require("../services/metaAds");

router.get("/", (req, res) => {
  res.render("dashboard");
});

router.post("/create-ad", async (req, res) => {
  const { adText } = req.body;

  if (!validateContent(adText)) {
    return res.send("❌ Ad rejected due to mental health policy");
  }

  try {
    await createCampaign(adText);
    res.send("✅ Campaign created (Paused for safety)");
  } catch (error) {
    res.send("❌ Error creating campaign");
  }
});

module.exports = router;
