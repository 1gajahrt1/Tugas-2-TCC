CREATE DATABASE IF NOT EXISTS notes_db;

USE notes_db;

CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    isi TEXT NOT NULL,
    tanggal_dibuat TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notes(judul, isi)
VALUES
('Belajar Cloud', 'Migrasi database ke VM'),
('Belajar Express', 'Membuat REST API');