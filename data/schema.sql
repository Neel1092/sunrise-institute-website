-- Sunrise Institute Database Schema for MySQL / phpMyAdmin (XAMPP)

CREATE DATABASE IF NOT EXISTS `sunrise_institute` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `sunrise_institute`;

-- Enquiries Table
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `reference_id` VARCHAR(50) NOT NULL UNIQUE,
  `full_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(20) NOT NULL,
  `course_interest` VARCHAR(150) NOT NULL,
  `learning_mode` VARCHAR(50) DEFAULT 'Classroom Training (Thane)',
  `preferred_time` VARCHAR(100) DEFAULT 'Morning Batch (10 AM - 1 PM)',
  `message` TEXT,
  `status` VARCHAR(20) DEFAULT 'New',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Sample Initial Enquiry Data
INSERT INTO `enquiries` (`reference_id`, `full_name`, `email`, `phone`, `course_interest`, `learning_mode`, `preferred_time`, `message`)
VALUES
('SUN-8921', 'Aarav Sharma', 'aarav.sharma@gmail.com', '+91 98201 54321', 'Certified Ethical Hacker (CEH v13 AI)', 'Classroom Training (Thane)', 'Morning Batch (10 AM - 1 PM)', 'Interested in the upcoming weekend CEH v13 batch in Thane.'),
('SUN-4310', 'Priya Deshmukh', 'priya.deshmukh@outlook.com', '+91 97690 12345', 'SOC Analyst & Incident Response', 'Classroom Training (Thane)', 'Weekend Batch (Sat-Sun)', 'Requesting information on placement assistance and batch timings.');
