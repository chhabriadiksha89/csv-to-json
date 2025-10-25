function setDeep(obj, path, value){
    const keys = path.split('.');
    let current = obj;

    keys.forEach((key,i) => {
        if(i === keys.length - 1){
            current[key] = value;
        }else{
            if(!current[key]) current[key] = {};
            current = current[key];
        }
    });
}

function groupAge(age) {
    if(age < '20') return '< 20';
    if(age < '40') return '20 to 40';
    if(age < '60') return '40 to 60';
    return '> 60';
}

module.exports = { setDeep, groupAge };