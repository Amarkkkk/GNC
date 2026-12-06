const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your admin password: ", async (password) => {
    try {
        const hash = await bcrypt.hash(password, 12);

        console.log("\nYour bcrypt password hash:\n");
        console.log(hash);

    } catch (error) {
        console.error("Hash generation failed:", error);
    } finally {
        rl.close();
    }
});