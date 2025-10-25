# CSV to JSON Converter API (MERN)

## Overview

This project provides an efficient CSV to JSON Converter API built with Node.js and Express. It is designed to handle large datasets by using streaming and batch database inserts.

# Key Functionality:

- Accepts CSV file uploads via a dedicated API endpoint.

- Converts each CSV row into nested JSON objects, supporting dot notation in headers for complex field structures `(e.g., user.name becomes { "user": { "name": ... } }).`

- Stores the processed data in PostgreSQL (specifically in the users table).

- Calculates and reports the age-group distribution of the processed records.

- Efficiently handles large CSV files (50k+ records) using streaming and batch insertion into the database to minimize memory usage and latency.

- The setup is fully customizable and production-ready.

# Project Structure

The structure is organized for modularity, separating configuration, database logic, utilities, services, and routing.

```
csv-to-json/
│
├── src/
│   ├── index.js                # Main server file
│   ├── config/
│   │   └── env.js              # Environment variables
│   ├── db/
│   │   └── pool.js             # PostgreSQL connection pool
│   ├── utils/
│   │   ├── csvParser.js        # Custom CSV parsing logic (streaming)
│   │   └── helpers.js          # Nested object setter & age grouping logic
│   ├── services/
│   │   └── userService.js      # CSV conversion, validation, & DB batch insert
│   └── routes/
│       └── convertRoute.js     # API route for CSV file upload
│
├── uploads/                    # Folder for temporary  CSV uploads (managed by Multer)
├── .env                        # Environment variables configuration
├── package.json
└── README.md
```


# Environment Variables

- Create a file named .env in the project root directory and configure the following variables:

- PORT=4000
- CSV_PATH=./uploads/input.csv
- DB_URL=postgres://username:password@localhost:5432/kelpdb
BATCH_SIZE=1000


- PORT :The port number for the Express server.

- CSV_PATH :Default path for CSV file processing (optional).

- DB_URL: Connection string for your PostgreSQL database.

- BATCH_SIZE: The number of records processed per batch insert into the database (critical for performance on large files).

- PostgreSQL Table: The data is stored in the users table. Run the following SQL command to create the necessary structure:

```
CREATE TABLE public.users (
    id serial PRIMARY KEY,
    name varchar NOT NULL,
    age int NOT NULL,
    address jsonb,
    additional_info jsonb
);
```


# Installation

- Clone the repository: git clone https://gitlab.com/chhabriadiksha89/csv-to-json
- cd csv-to-json


# Install dependencies:

1. npm install


2. Ensure your PostgreSQL instance is running and your .env file is configured correctly.


# Running the Server

Start the Node.js server using the main entry file:

```node src/index.js```


The server will be accessible at: `http://localhost:4000`

# API Usage

## Endpoint


| Method | Path | Description |
| :------- | :------: | -------: |
| **POST** | `/convert` |  Accepts a multipart form-data upload of a CSV file for processing.|

## Form Data

| Key | Type | Description |
| :------- | :------: | -------: |
| **file** | **File** |  The CSV file to be converted and processed.|

### Example using cURL

You can test the endpoint using the command line with `curl`:

```bash
curl -X POST -F "file=@uploads/dummy.csv" http://localhost:4000/convert

Example Response

The API returns the successfully processed JSON data as an array of objects:

[
    {
        "name": { "firstName": "Rohit", "lastName": "Prasad" },
        "age": 35,
        "address": {
            "line1": "A-563 Rakshak Society",
            "line2": "New Pune Road",
            "city": "Pune",
            "state": "Maharashtra"
        },
        "gender": "male"
    }
]


Console Output:

While the JSON response is sent to the client, the age distribution is simultaneously printed in the server console:

Age-Group % Distribution:
< 20: 20.00%
20 to 40: 45.00%
40 to 60: 25.00%
> 60: 10.00%
```
