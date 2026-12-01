const fs = require('fs');

const folder = 'C:\\Users\\Public\\TallyBridge';

fs.mkdirSync(folder, { recursive: true });

fs.writeFileSync(
    folder + '\\print-request.txt',
    '234',
    'utf8'
);

console.log('Print request sent.');