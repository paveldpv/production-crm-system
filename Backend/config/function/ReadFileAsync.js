const fs = require('fs');
const util = require('util');

const readfile = util.promisify(fs.readFile)

module.exports =  readfile