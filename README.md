# 🌌 Public API Assignment – NASA APOD API

## 📌 Assignment Objectives

This assignment demonstrates the following:

- Find a public API and obtain the necessary authentication keys
- Access and test the public API to understand how it works
- Understand and interpret API responses (JSON format)

---

## 🚀 Public API Used

**API Name:** NASA Astronomy Picture of the Day (APOD)  
**Official API Website:** https://api.nasa.gov/  
**Endpoint Used:**

https://api.nasa.gov/planetary/apod

---

## 🔑 Authentication Process

NASA provides a free API key for accessing its public APIs.

### Steps to Obtain an API Key:

1. Visit: https://api.nasa.gov/
2. Click on "Generate API Key"
3. Fill in the required details
4. Copy the generated API key
5. Use the API key in your request URL:

https://api.nasa.gov/planetary/apod?api_key=YOUR_API_KEY

NASA also provides a demo key for testing:

api_key=DEMO_KEY

---

## 🛠️ How the API Was Accessed

The API was accessed using **Node.js** by sending an HTTP GET request.

### Run the Project

bash
node public_api.js

Console Output Example:
Request sent to NASA API...
HTTP Status: 200

🌌 Astronomy Picture of the Day
-----------------------------------
Title: Unexplained Shocks Around a White Dwarf Star
Date: 2026-02-16
Type: image
Image URL: https://apod.nasa.gov/apod/image/2602/WhiteDwarfShock_VLT_960.jpg

Key Learnings
1️. HTTP Status Codes
--> 200 OK → Request was successful
--> Confirms that the API call worked properly

2️. JSON Response Structure
The response contains structured data fields:
--> Field	Description
--> title	Title of the astronomy image
--> date	Date of the image
--> media_type	Type of media (image/video)
--> url	Image or video URL
--> explanation: Detailed description of the image
--> The Node.js program extracts these fields and prints them in a readable format.

3️. How the API Works
--> Client sends an HTTP GET request
--> API authenticates using an API key
--> The server processes the request
--> Server returns JSON response
--> Application parses and displays data

Project Structure
public_api_assignment/
│── public_api.js
|-- package-lock.json
|-- package.json
│── README.md

Conclusion
This assignment successfully demonstrates:
--> Accessing a real-world public API
--> Using API authentication keys
--> Sending HTTP requests using Node.js
--> Understanding JSON responses
--> Interpreting HTTP status codes
--> Extracting and displaying structured API data
