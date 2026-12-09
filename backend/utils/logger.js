
import winston from "winston";

const logger = winston.createLogger({
    level: "info",

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),

    transports: [
        // Save all important logs
        new winston.transports.File({
          filename: "logs/error.log",
          level: "error"  
        }),

        // Save normal activity logs
        new winston.transports.File({
            filename: "logs/activity.log"
        })
    ]
});

export default logger;