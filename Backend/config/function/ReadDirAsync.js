const fs = require('fs');
const util = require('util');

const readdir = util.promisify(fs.readdir)

module.exports =  readdir