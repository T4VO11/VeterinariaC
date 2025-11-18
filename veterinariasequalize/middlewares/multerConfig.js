// Middlewares/multerConfig.js

const multer = require('multer');
const path = require('path');
const fs = require('fs');

const createUploader = (entity) => {
  const dir = `./uploads/${entity}`;

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, dir);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const filename = file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname);
      cb(null, filename);
    }
  });

  const fileFilter = (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif|webp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb('Error: ¡Solo se admiten imágenes (JPEG, JPG, PNG, GIF, WEBP)!');
  };

  const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 * 5 } // Límite de 5MB
  });

  // Middleware personalizado para agregar URL pública a los archivos
  const uploadWithURL = (fieldName, maxCount = 1) => {
    return (req, res, next) => {
      upload.array(fieldName, maxCount)(req, res, (err) => {
        if (err) {
          return res.status(400).json({ mensaje: err.message });
        }
        
        // Agregar URL pública a cada archivo subido
        if (req.files && req.files.length > 0) {
          req.files.forEach(file => {
            file.publicUrl = `http://localhost:3000/uploads/${entity}/${file.filename}`;
          });
        }
        
        next();
      });
    };
  };

  return {
    single: (fieldName) => upload.single(fieldName),
    array: (fieldName, maxCount) => upload.array(fieldName, maxCount),
    uploadWithURL: uploadWithURL
  };
};

module.exports = createUploader;