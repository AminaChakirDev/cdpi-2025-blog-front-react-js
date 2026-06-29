import { useState } from 'react';

export default function ImageUploader({ onUploadSuccess }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    // Créer un FormData
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'laplateforme');

    // Upload vers Cloudinary
    fetch('https://api.cloudinary.com/v1_1/dpsq1taor/image/upload', {
      method: 'POST',
      body: formData
    })
      .then((response) => response.json())
      .then((data) => {
        // Récupérer l'url de l'image uploadée
        onUploadSuccess(data.url);
      })
      .catch((error) => {
        console.error('Erreur upload:', error);
      })
      .finally(() => {
        setUploading(false);
      });
  };

  return (
    <div>
      <input 
        type="file" 
        accept="image/*"
        onChange={handleUpload}
        disabled={uploading}
      />
      {uploading && <p>Upload en cours...</p>}
    </div>
  );
}