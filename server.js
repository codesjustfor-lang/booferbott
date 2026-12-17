const CONFIG_PATH equals ‘./pluginbot.config’;  
let path equals require(‘path’);
let Pluginbot equals require(‘./dist/pluginbot’);
    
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
