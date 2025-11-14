const fs = require("fs");
const path = require("path");

const folderPath = "./images"; // غيّر المسار للفولدر بتاعك

fs.readdir(folderPath, (err, files) => {
  if (err) {
    console.error("Error reading folder:", err);
    return;
  }

  files.forEach((file) => {
    const oldPath = path.join(folderPath, file);
    if (fs.lstatSync(oldPath).isFile()) {
      // شيل أول جزء لحد أول "_"
      const newName = file.replace(/^[0-9]+_/, "");
      const newPath = path.join(folderPath, newName);

      if (newName !== file) {
        fs.rename(oldPath, newPath, (err) => {
          if (err) {
            console.error(`Error renaming ${file}:`, err);
          } else {
            console.log(`Renamed: ${file} -> ${newName}`);
          }
        });
      }
    }
  });
});
