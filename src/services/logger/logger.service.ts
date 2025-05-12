import logger, { Logger } from "pino";
import dayjs from "dayjs";

const log: Logger = logger({
  //   prettyPrint: true,
  base: {
    pid: false,
  },
  timestamp: () => `,"time":"${dayjs().format()}"`,
  transport: {
    target: "pino-pretty",
    options: {
      colorize: true,
      translateTime: true,
      ignore: "pid,hostname",
    },
  },
});

export default log;
