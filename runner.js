const vm = require("node:vm");
const User = require("./models/user");
function runCode(code) {
  const logs = [];

  try {
    if (/\b(import|require)\b/i.test(code)) {
      return {
        success: false,
        output: "استفاده از import و require مجاز نیست!",
      };
    }

    const MAX_OUTPUT = 64 * 1024;
    let outputSize = 0;

    const sandbox = {
      console: {
        log: (...args) => {
          const message = args.map(String).join(" ");

          if (outputSize + message.length > MAX_OUTPUT) {
            throw new Error("Output limit exceeded");
          }

          outputSize += message.length;
          logs.push(message);
        },
      },
    };

    if (Buffer.byteLength(code, "utf8") > 32 * 1024) {
      return {
        success: false,
        output: "Code is too large!",
      };
    }

    vm.runInNewContext(code, sandbox, {
      timeout: 1000,
    });

    return {
      success: true,
      output: logs.length ? logs.join("\n") : "No output",
    };
  } catch (error) {
    return {
      success: false,
      output: error.message,
    };
  }
}

module.exports = runCode;
