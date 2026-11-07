const Winston = require('winston');
const path = require('path');
const settings = require(__dirname + "/json/settings.json");
const fs = require('fs-extra');

var loggers = {};

exports.init = function() {
    var loggersKeys = Object.keys(settings.log);
    
    for (var i = 0; i < loggersKeys.length; i++) {
        let key = loggersKeys[i];
        let obj = settings.log[key];
        let transports = [];

        if (settings.fileLogging !== false) {
            let dir = path.dirname(obj.filename);
            if (!fs.existsSync(dir))
                fs.mkdirSync(dir);

            transports.push(new (Winston.transports.File)(obj));
        }

        if (settings.consoleOutput) {
            let consoleOptions = {
                level: (process.env.REPLIT_DEV_DOMAIN || !process.stdin.isTTY) ? 'error' : 'info'
            };

            if (key === 'access') {
                consoleOptions.format = Winston.format((info) => {
                    if (info.message === 'connect')
                        return false;

                    return info;
                })();
            }

            transports.push(new (Winston.transports.Console)(consoleOptions));
        }

        loggers[key] =  Winston.createLogger({
            transports: transports,
            // Winston warns and buffers entries when every output is disabled.
            // Respect the logging settings without creating a zero-transport
            // logger that can accumulate discarded debug messages.
            silent: transports.length === 0
        });    
    }
}

exports.log = loggers;