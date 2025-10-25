const fs = require('fs');
const readLine = require('readline');
const { parseCsvSingleLine } = require('../utils/csvParser');
const { setDeep } = require('../utils/helpers');

async function csvToJson(filePath){
    const stream = fs.createReadStream(filePath);
    const rl = readLine.createInterface({ input: stream, crlfDelay: Infinity });

    let header = null;
    const data = [];

    for await(const line of rl){
        if(!header){
            header = parseCsvSingleLine(line);
            continue;
        }

        const values = parseCsvSingleLine(line);
        const obj = {};

        header.forEach((key, i) => setDeep(obj, key, values[i]));
        data.push(obj);
    }
    return data;
}

module.exports = { csvToJson };