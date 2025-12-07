const { exec } = require('child_process');

// Function to rebuild CSS with Tailwind
function rebuildCSS() {
    console.log('Rebuilding CSS with Tailwind...');

    exec(
        'npx tailwindcss -i ./src/index.css -o ./src/output.css',
        (error, stdout, stderr) => {
            if (error) {
                console.error(`Error: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`Stderr: ${stderr}`);
                return;
            }
            console.log('CSS rebuilt successfully!');
            console.log(stdout);
        }
    );
}

// Run immediately
rebuildCSS();

// Optionally, you could set up a watcher here
// For now, we'll just run once