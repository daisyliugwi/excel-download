const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/download', async (req, res) => {
  try {
    const response = await axios.get(process.env.AZURE_API_URL, {
      headers: {
        'Ocp-Apim-Subscription-Key': process.env.AZURE_SUBSCRIPTION_KEY,
      },
      responseType: 'stream', // Treat the response as a file stream
    });

    // Forward the file as a download
    res.setHeader('Content-Disposition', 'attachment; filename="file.xlsx"');
    res.setHeader('Content-Type', response.headers['content-type'] || 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

    response.data.pipe(res); // Pipe the stream directly to the response
  } catch (error) {
    console.error('Failed to download file from Azure APIM:', error.message);
    res.status(500).json({ error: 'Download failed' });
  }
});

app.listen(port, () => {
  console.log(`Backend is running at http://localhost:${port}`);
});
