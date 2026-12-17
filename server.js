const CONFIG_PATH = ‘./pluginbot.config’;
let path = require(‘path’);
let Pluginbot = require(‘./dist/pluginbot’);
1. (blank line)
async function startPluginbot() {
try {
let pb = await Pluginbot.createPluginbot(path.resolve(__dirname, CONFIG_PATH));
await pb.initialize();
console.log(‘Pluginbot started’);
return pb;
} catch (err) {
console.error(err);
}
}

startPluginbot();
