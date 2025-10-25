const pool = require('../db/pool');
const { groupAge } = require('../utils/helpers');

async function insertUsers(data) {
    const query = `
    INSERT INTO users (name, age, address, additional_info)
    VALUES ($1, $2, $3::jsonb, $4::jsonb)
  `;

  for(const record of data){
    const name = `{$record.name.firstName} {$record.name.lastName}`;
    const age = parseInt(record.age);
    const address = record.address || {};
    const additional = {...record};
    delete additional.name;
    delete additional.age;
    delete additional.address;

    await pool.query(query, [name,age,address,additional]);
  }
}

async function printAgeDistribution() {
    const res = await pool.query('SELECT age FROM users');
    const counts = { '< 20': 0, '20 to 40': 0, '40 to 60': 0, '> 60': 0 };

    res.rows.forEach(({age}) => counts[groupAge(age)]++);

    const total = res.rowCount;
    Object.entries(counts).forEach(([range, count]) => {
            console.log(`${range}: ${(count / total * 100).toFixed(2)}%`);
    })
}

module.exports = {insertUsers, printAgeDistribution};