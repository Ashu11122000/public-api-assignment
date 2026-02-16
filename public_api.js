import fetch from "node-fetch";

const API_KEY = "QNC6binDLdtaEiLMSioIvmhgHhEhhx0GMxLa17Wo";

async function getAstronomyPicture() {
  try {
    const endpoint = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`;

    const response = await fetch(endpoint);

    console.log("Request sent to NASA API...");
    console.log("HTTP Status:", response.status);

    if (!response.ok) {
      throw new Error("Something went wrong while fetching data.");
    }

    const result = await response.json();

    console.log("\n🌌 Astronomy Picture of the Day");
    console.log("-----------------------------------");
    console.log("Title:", result.title);
    console.log("Date:", result.date);
    console.log("Type:", result.media_type);
    console.log("Image URL:", result.url);
    console.log("\nDescription:\n");
    console.log(result.explanation);

  } catch (err) {
    console.error("Error fetching data:", err.message);
  }
}

getAstronomyPicture();