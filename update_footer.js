const fs = require('fs');
const path = require('path');

// New footer HTML structure
const newFooter = `    <footer>
        <div class="footer-content">
            <div class="footer-bottom">
                <p>&copy; 2023 Grateful Gatherings. All rights reserved.</p>
            </div>
        </div>
    </footer>`;

// Function to update footer in a file
function updateFooterInFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Replace any existing footer with the new one
        const footerRegex = /\s*<footer>[\s\S]*?<\/footer>/;
        if (footerRegex.test(content)) {
            content = content.replace(footerRegex, '\n' + newFooter + '\n');
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`✅ Updated footer in ${filePath}`);
            return true;
        } else {
            // If no footer exists, add it before the closing body tag
            if (content.includes('</body>')) {
                content = content.replace('</body>', newFooter + '\n</body>');
                fs.writeFileSync(filePath, content, 'utf8');
                console.log(`✅ Added footer to ${filePath}`);
                return true;
            } else {
                console.log(`❌ No </body> tag found in ${filePath}`);
                return false;
            }
        }
    } catch (error) {
        console.error(`❌ Error processing ${filePath}:`, error.message);
        return false;
    }
}

// Get all HTML files in the current directory
const htmlFiles = fs.readdirSync('.').filter(file => file.endsWith('.html'));

// Update footer in each HTML file
console.log('Updating footers in HTML files...');
let updatedCount = 0;

htmlFiles.forEach(file => {
    if (updateFooterInFile(file)) {
        updatedCount++;
    }
});

console.log(`\n✅ Updated ${updatedCount} of ${htmlFiles.length} HTML files.`);
