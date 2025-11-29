const fs = require('fs');
const path = require('path');

// List of HTML files to update
const htmlFiles = [
    'about.html',
    'contact.html',
    'event-register.html',
    'events.html',
    'feedback.html',
    'gallery.html',
    'index.html',
    'login.html',
    'package-selection.html',
    'services.html',
    'signup.html'
];

// Patterns to search and replace
const patterns = [
    { from: 'href="css/', to: 'href="' },
    { from: 'src="js/', to: 'src="' },
    { from: 'src="images/', to: 'src="' },
    { from: 'href="images/', to: 'href="' },
    { from: 'url("../images/', to: 'url("../' },
    { from: 'url(../images/', to: 'url(../' },
    { from: 'url("images/', to: 'url("' },
    { from: 'url(images/', to: 'url(' }
];

// Function to update file paths in a file
function updateFilePaths(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let updated = false;
        
        patterns.forEach(pattern => {
            if (content.includes(pattern.from)) {
                content = content.replace(new RegExp(pattern.from, 'g'), pattern.to);
                updated = true;
            }
        });
        
        if (updated) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated paths in ${filePath}`);
        } else {
            console.log(`No paths to update in ${filePath}`);
        }
    } catch (error) {
        console.error(`Error processing ${filePath}:`, error.message);
    }
}

// Process all HTML files
htmlFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        updateFilePaths(filePath);
    } else {
        console.log(`File not found: ${filePath}`);
    }
});

console.log('Path update completed!');
