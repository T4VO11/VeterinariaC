const fs = require('fs');
const path = require('path');

const uploadsDir = path.join(__dirname, '../uploads');

function getImagesById(entity, id) {
  const entityDir = path.join(uploadsDir, entity);
  const prefix = `imagen-${id}-`; // Asumiendo un prefijo estándar si lo usas al nombrar

  if (!fs.existsSync(entityDir)) {
    return [];
  }

  const allFiles = fs.readdirSync(entityDir);
  return allFiles.map(file => `/uploads/${entity}/${file}`);
}


function deleteImage(entity, filename) {
  const filePath = path.join(uploadsDir, entity, filename);

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true; // Se eliminó con éxito
  }
  return false; // El archivo no existía
}

module.exports = {
  getImagesById,
  deleteImage,
};