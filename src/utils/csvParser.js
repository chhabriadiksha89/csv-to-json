function parseCsvSingleLine(singleLine){
    const parsedFields = [];
    let currentField = '';
    let isInsideQuotes = false;


    for(let i = 0; i < singleLine.length; i++){
        const char = singleLine[i];

        if(isInsideQuotes){
            if( char === '"'){
                if(singleLine[i+1] === '"'){
                    currentField+= '"';
                    i++;
                } else {
                    isInsideQuotes = false;
                }
            } else {
                currentField += char;
            }
        } else {
            if (char === ',') {
                parsedFields.push(currentField.trim());
                currentField = '';
            } else if (char === '"') {
                isInsideQuotes = true;
            } else {
                currentField += char;
            }
        }
    }
    parsedFields.push(currentField.trim());
    return parsedFields;
}

module.exports = { parseCsvSingleLine };
