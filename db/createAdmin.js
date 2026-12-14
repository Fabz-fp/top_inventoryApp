require("dotenv").config();

const readline = require("node:readline");
const bcrypt = require("bcryptjs");
const pool = require("./pool");

const USERNAME = "BurrowLead";

function promptForPassword() {
  return new Promise((resolve) => {
    const stdin = process.stdin;
    const stdout = process.stdout;

    stdout.write(`Enter password for ${USERNAME}: `);

    stdin.resume();
    stdin.setRawMode(true);

    let password = "";

    function handleInput(char) {
      char = char.toString();

      if (char === "\u0003") {
        stdout.write("\nCancelled.\n");
        stdin.setRawMode(false);
        stdin.pause();
        process.exit(1);
      }

      if (char === "\r" || char === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.removeListener("data", handleInput);
        stdout.write("\n");
        resolve(password);
        return;
      }

      if (char === "\u007f" || char === "\b") {
        password = password.slice(0, -1);
        return;
      }

      password += char;
    }

    stdin.on("data", handleInput);
  });
}

async function createAdmin() {
  try {
    const password = await promptForPassword();

    if (password.length < 12) {
      throw new Error("Password must contain at least 12 characters.");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    await pool.query(
      `INSERT INTO admins (username, password_hash)
      VALUES ($1, $2)`,
      [USERNAME, passwordHash]
    );

    console.log(`Administrator "${USERNAME}" created successfully!`);
  } catch (error) {
    console.error("Could not create administrator:", error.message);
  } finally {
    await pool.end();
  }
}

createAdmin();
