-- MySQL dump 10.17  Distrib 10.3.23-MariaDB, for Linux (x86_64)
--
-- Host: localhost    Database: kotakbuku
-- ------------------------------------------------------
-- Server version	10.3.23-MariaDB

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE DATABASE IF NOT EXISTS `kotakbuku` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `kotakbuku`;

--
-- Table structure for table `CATEGORY`
--

DROP TABLE IF EXISTS `CATEGORY`;
CREATE TABLE `CATEGORY` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `NAME_CATEGORY` varchar(100) DEFAULT NULL,
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

LOCK TABLES `CATEGORY` WRITE;
INSERT INTO `CATEGORY` VALUES 
(1,'Komik Anak','2020-12-22 07:41:06','2020-12-22 07:41:06'),
(5,'Buku Anak','2020-12-29 00:11:26','2020-12-29 00:11:26'),
(6,'Travel Humor','2020-12-29 00:37:24','2020-12-29 00:37:24'),
(7,'Parenting','2020-12-29 00:42:49','2020-12-29 00:42:49'),
(8,'Bisnis dan Keuangan','2020-12-29 00:58:12','2020-12-29 00:58:12'),
(9,'Agama Islam','2020-12-29 01:37:59','2020-12-29 01:37:59'),
(10,'Seni & Desain','2021-07-20 08:51:45','2021-07-20 01:37:15'),
(11,'Pengembangan Diri','2021-07-20 08:51:14','2021-07-20 01:46:12'),
(12,'Novel','2025-06-04 23:19:51','2025-06-04 23:19:51');
UNLOCK TABLES;

--
-- Table structure for table `BUKU`
--

DROP TABLE IF EXISTS `BUKU`;
CREATE TABLE `BUKU` (
  `ID` int(11) NOT NULL AUTO_INCREMENT,
  `book_title` varchar(200) DEFAULT NULL,
  `book_author` varchar(45) DEFAULT NULL,
  `filename` varchar(255) DEFAULT NULL,
  `content` varchar(400) DEFAULT NULL,
  `STATUS` varchar(45) DEFAULT 'masuk',
  `CATEGORY_ID` int(11) NOT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `user_id` int(11) NOT NULL DEFAULT 2,
  `kepemilikan` varchar(50) DEFAULT 'umum',
  PRIMARY KEY (`ID`,`CATEGORY_ID`),
  KEY `fk_BUKU_CATEGORY1_idx` (`CATEGORY_ID`),
  CONSTRAINT `fk_BUKU_CATEGORY1` FOREIGN KEY (`CATEGORY_ID`) REFERENCES `CATEGORY` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=292 DEFAULT CHARSET=utf8mb4;

LOCK TABLES `BUKU` WRITE;
INSERT INTO `BUKU` VALUES 
(1,'Plants VS Zombies Dunia Binatang','Xiao Jiang Nan','[\"Buku.jpg\"]',NULL,'masuk',1,'2021-07-19 01:44:05','2021-07-19 01:44:05',2,'pribadi'),
(2,'Plants VS Zombies Eksplorasi Dunia','Xiao Jiang Nan','[\"2.jpg\"]',NULL,'masuk',1,'2021-07-19 01:51:49','2021-07-19 01:51:49',2,'pribadi'),
(3,'Plants VS Zombies Gunung Api dan Gempa Bumi','Xiao Jiang Nan','[\"3.jpg\"]',NULL,'masuk',1,'2021-07-19 01:52:12','2021-07-19 01:52:12',2,'pribadi'),
(5,'Plants VS Zombies Penemu dan Ilmuwan','Xiao Jiang Nan','[\"5.jpg\"]',NULL,'masuk',1,'2021-07-19 01:53:03','2021-07-19 01:53:03',2,'pribadi'),
(7,'Plants VS Zombies Eksperimen Seru','Xiao Jiang Nan','[\"14.jpg\"]',NULL,'masuk',1,'2021-07-19 02:13:16','2021-07-19 02:13:16',2,'pribadi'),
(8,'Plants VS Zombies Komputer dan Internet','Xiao Jiang Nan','[\"13.jpg\"]',NULL,'masuk',1,'2021-07-19 02:13:39','2021-07-19 02:13:39',2,'pribadi'),
(10,'Plants VS Zombies Dinosaurus','Xiao Jiang Nan','[\"7.jpg\"]',NULL,'masuk',1,'2021-07-19 02:14:26','2021-07-19 02:14:26',2,'pribadi'),
(11,'Plants VS Zombies Geografi','Xiao Jiang Nan','[\"10.jpg\"]',NULL,'masuk',1,'2021-07-19 02:15:17','2021-07-19 02:15:17',2,'pribadi'),
(12,'Plants VS Zombies Otak','Xiao Jiang Nan','[\"9.jpg\"]',NULL,'masuk',1,'2021-07-19 02:15:38','2021-07-19 02:15:38',2,'pribadi'),
(13,'Plants VS Zombies Tubuh Manusia','Xiao Jiang Nan','[\"12.jpg\"]',NULL,'masuk',1,'2021-07-19 02:16:13','2021-07-19 02:16:13',2,'pribadi'),
(14,'Plants VS Zombies Serangga','Xiao Jiang Nan','[\"6.jpg\"]',NULL,'masuk',1,'2021-07-19 02:16:40','2021-07-19 02:16:40',2,'pribadi'),
(15,'Plants VS Zombies Misteri di Dunia','Xiao Jiang Nan','[\"4.jpg\"]',NULL,'masuk',1,'2021-07-19 02:24:25','2021-07-19 02:24:25',2,'pribadi'),
(16,'Cooking Math','Shin Hye Young','[\"21.jpg\"]',NULL,'masuk',1,'2021-07-19 05:50:01','2021-07-19 05:50:01',2,'pribadi'),
(17,'Why? Useful and Harmful insect','Youngju AN','[\"18.jpg\"]',NULL,'masuk',1,'2021-07-19 05:51:09','2021-07-19 05:51:09',2,'pribadi'),
(18,'Misteri Matematika','Do Ki Seong','[\"17.jpg\"]',NULL,'masuk',1,'2021-07-19 05:52:39','2021-07-19 05:52:39',2,'pribadi'),
(19,'Why? insects','Lee Kwang Woong','[\"19.jpg\"]',NULL,'masuk',1,'2021-07-19 05:53:18','2021-07-19 05:53:18',2,'pribadi'),
(20,'Rahasia Matematika','Kwon Chan Ho','[\"15.jpg\"]',NULL,'masuk',1,'2021-07-19 05:54:05','2021-07-19 05:54:05',2,'pribadi'),
(21,'Komik Halal Haram','Dian K. & Tethy E.','[\"16.jpg\"]',NULL,'pinjam',1,'2021-07-19 05:54:50','2021-07-19 05:54:50',2,'pribadi'),
(22,'Perubahan Fisika dan Kimia dalam Makanan','Jin-Sub','[\"22.jpg\"]',NULL,'masuk',1,'2021-07-19 06:01:14','2021-07-19 06:01:14',2,'pribadi'),
(23,'Teka-teki Matematika','Do Ki Sung','[\"23.jpg\"]',NULL,'order',1,'2021-07-19 06:02:10','2021-07-19 06:02:10',2,'pribadi'),
(24,'Keluarga Irit Tip Irit Mengasuh Adik Baru','Lee Bong Gi','[\"26_20210720_111218_0003.jpg\"]',NULL,'masuk',1,'2021-07-19 21:13:31','2021-07-19 21:13:31',2,'pribadi'),
(25,'Keluarga Irit Tip Hemat Saat Mama Pergi','Kim Hak Yeon','[\"28_20210720_111218_0005.jpg\"]',NULL,'masuk',1,'2021-07-19 22:22:53','2021-07-19 22:22:53',2,'pribadi'),
(26,'Keluarga Irit Tip Cerdas Menggunakan Kulkas','Storybox','[\"27_20210720_111218_0004.jpg\"]',NULL,'masuk',1,'2021-07-19 23:00:57','2021-07-19 23:00:57',2,'pribadi'),
(27,'Keluarga Irit Perjuangan Keluar Dari Kemiskinan','E-Room','[\"31_20210720_111218_0008.jpg\"]',NULL,'cek',1,'2021-07-19 23:02:05','2021-07-19 23:02:05',2,'pribadi'),
(28,'Keluarga Irit Si Ahli Irit','Yim Chang Ho','[\"29_20210720_111218_0006.jpg\"]',NULL,'masuk',1,'2021-07-20 00:04:11','2021-07-20 00:04:11',2,'pribadi'),
(29,'Keluarga Irit Tantangan Hemat Keluarga Bindae','Lee Bong Ki','[\"30_20210720_111218_0007.jpg\"]',NULL,'masuk',1,'2021-07-20 00:05:24','2021-07-20 00:05:24',2,'pribadi'),
(30,'Keluarga Irit Wisata Hemat Naik Sepeda','Yang Tae Soo','[\"24_20210720_111218_0001.jpg\"]',NULL,'masuk',1,'2021-07-20 00:06:24','2021-07-20 00:06:24',2,'pribadi'),
(31,'Keluarga Irit Tip Hemat Energi','Kim Hak Yeon','[\"25_20210720_111218_0002.jpg\"]',NULL,'masuk',1,'2021-07-20 00:07:22','2021-07-20 00:07:22',2,'pribadi'),
(32,'Keluarga Super Irit Deollong si Youtuber Hemat','Yim Chang-Ho','[\"60.jpg\"]',NULL,'masuk',1,'2021-07-20 01:10:04','2021-07-20 01:10:04',2,'pribadi'),
(33,'Keluarga Irit Cara Pintar Hidup Hemat','Storybox','[\"61.jpg\"]',NULL,'masuk',1,'2021-07-20 01:10:54','2021-07-20 01:10:54',2,'pribadi'),
(34,'Keluarga Irit Mencari Siswa Berbakat Irit','Yim Chang-Ho','[\"62.jpg\"]',NULL,'masuk',1,'2021-07-20 01:11:32','2021-07-20 01:11:32',2,'pribadi'),
(35,'Keluarga Irit Jagoan Hidup Hemat','Lee Bong Gi','[\"63.jpg\"]',NULL,'masuk',1,'2021-07-20 01:11:59','2021-07-20 01:11:59',2,'pribadi'),
(36,'Keluarga irit Bertahan Hidup Dengan Uang Minim','Lee Bong Gi','[\"64.jpg\"]',NULL,'masuk',1,'2021-07-20 01:12:34','2021-07-20 01:12:34',2,'pribadi'),
(37,'Keluarga Irit Pekerjaan Sampingan','Lee Bong Gi','[\"65.jpg\"]',NULL,'masuk',1,'2021-07-20 01:13:01','2021-07-20 01:13:01',2,'pribadi'),
(38,'Keluarga Irit Istilah Ekonomi Sehari-hari','Jang You Jeong','[\"66.jpg\"]',NULL,'masuk',1,'2021-07-20 01:13:34','2021-07-20 01:13:34',2,'pribadi'),
(39,'Keluarga Irit Lomba keluarga Irit','Choi Bong Sun','[\"69.jpg\"]',NULL,'masuk',1,'2021-07-20 01:14:06','2021-07-20 01:14:06',2,'pribadi'),
(40,'Keluarga Irit Rajin Pangkal Kaya','Kim Yoon Soo','[\"67.jpg\"]',NULL,'masuk',1,'2021-07-20 01:14:36','2021-07-20 01:14:36',2,'pribadi'),
(41,'Keluarga Super Irit Amerika','Lee Joon Beom','[\"68.jpg\"]',NULL,'masuk',1,'2021-07-20 01:15:21','2021-07-20 01:15:21',2,'pribadi'),
(98,'Plants VS Zombies Tanggap Bencana','Xiao Jiang Nan','[\"tanggap_bencana.jpg\"]',NULL,'masuk',1,'2021-07-27 00:28:08','2021-07-27 00:28:08',2,'pribadi'),
(124,'Muhammad Al-Fatih #2','Handri Satria','[\"alfatih1.jpg\"]',NULL,'masuk',1,'2021-07-27 05:02:43','2021-07-27 05:02:43',2,'pribadi'),
(125,'Muhammad Al-Fatih #1','Handri Satria','[\"alfatih2.jpg\"]',NULL,'masuk',1,'2021-07-27 05:03:07','2021-07-27 05:03:07',2,'pribadi'),
(126,'Khalid Bin Walid Sang Pedang Allah','Handri Satria','[\"khalid.jpg\"]',NULL,'masuk',1,'2021-07-27 05:04:12','2021-07-27 05:04:12',2,'pribadi'),
(127,'Salahuddin Al-Ayyubi 01','Handri Satria','[\"salahuddin.jpg\"]',NULL,'masuk',1,'2021-07-27 05:05:12','2021-07-27 05:05:12',2,'pribadi'),
(128,'Battle Sciece: Forensic','Lee Joon Beom, Ju Sung Yun','[\"science.jpg\"]',NULL,'pinjam',1,'2021-07-28 00:56:05','2021-07-28 00:56:05',2,'pribadi'),
(129,'Komik Akhlak Anak Hebat','Lina Herlina','[\"akhlak.jpg\"]',NULL,'masuk',1,'2021-07-28 00:56:54','2021-07-28 00:56:54',2,'pribadi'),
(130,'Terdampar Di Kota-Kota Dalam Al Quran','Irvan Aqila','[\"kota quran.jpg\"]',NULL,'masuk',1,'2021-07-28 00:58:02','2021-07-28 00:58:02',2,'pribadi'),
(131,'Petualangan Bersejarah Ke Masjid-Masjid Di Dunia','Fitri Restiana','[\"masjid dunia.jpg\"]',NULL,'masuk',1,'2021-07-28 00:59:00','2021-07-28 00:59:00',2,'pribadi'),
(141,'Komik Sahabat Anak Muslim','Watiek Ideo & Riera Faaizah D.','[\"sahabat_muslim.jpg\"]',NULL,'masuk',1,'2021-10-21 02:28:01','2021-10-21 02:28:01',2,'pribadi'),
(142,'Komik Asma\'ul Husna','Izzah Annisa','[\"asmaul_husna.jpg\"]',NULL,'masuk',1,'2021-10-21 02:28:14','2021-10-21 02:28:14',2,'pribadi'),
(148,'Komik Kok, Gitu, Sih','Dian Kristiani','[\"kok_gitu.jpg\"]',NULL,'masuk',1,'2021-10-21 02:35:09','2021-10-21 02:35:09',2,'pribadi'),
(149,'Why? Tanaman','Lee Kwang Woong','[\"why_plants.jpg\"]',NULL,'masuk',1,'2021-10-21 02:36:32','2021-10-21 02:36:32',2,'pribadi'),
(150,'Jawaban Seru dari 234 Pertanyaan Kerenmu','Shin Jin','[\"jawaban_seru.jpg\"]',NULL,'masuk',1,'2021-10-21 02:37:08','2021-10-21 02:37:08',2,'pribadi'),
(151,'Dunia Tak Seindah Pelangi','Stella Ernes','[\"dunia_tak_seindah_pelangi.jpg\"]',NULL,'cek',5,'2021-11-22 00:04:54','2021-11-22 00:04:54',2,'pribadi'),
(152,'Keluarga Super Irit Tip Berhemat 2 hari 1 malam','Lee Bong Gi','[\"2hari.jpg\"]',NULL,'masuk',1,'2022-01-12 02:11:48','2022-01-12 02:11:48',2,'pribadi'),
(153,'Keluarga Super Irit Irit-irit Dahulu Berwisata Kemudian','Yim Chang Ho','[\"berwisata.jpg\"]',NULL,'masuk',1,'2022-01-12 02:21:03','2022-01-12 02:21:03',2,'pribadi'),
(154,'Keluarga Super Irit Menggalang Dana Bersama Deollong','Yim Chang Ho','[\"galang dana.jpg\"]',NULL,'masuk',1,'2022-01-12 02:22:04','2022-01-12 02:22:04',2,'pribadi'),
(155,'Keluarga Super Irit Hemat Di Sekolah','An Young Ju','[\"hematdisekolah.jpg\"]',NULL,'masuk',1,'2022-01-12 02:22:38','2022-01-12 02:22:38',2,'pribadi'),
(156,'Keluarga Super Irit Kompetisi Paling Irit','Lee Seung Hee','[\"kompetisipaling.jpg\"]',NULL,'masuk',1,'2022-01-12 02:23:28','2022-01-12 02:23:28',2,'pribadi'),
(157,'Keluarga Super Irit Liburan Hemat Keluarga Irit','Ryu Soo Hyung','[\"liburanhemat.jpg\"]',NULL,'masuk',1,'2022-01-12 02:24:31','2022-01-12 02:24:31',2,'pribadi'),
(170,'Horton Hatches The Egg','Dr. Seuss','[\"horton.jpg\"]',NULL,'masuk',5,'2022-06-24 01:13:33','2022-06-24 01:13:33',2,'pribadi'),
(171,'Oh, The Places You\'ll Go!','Dr. Seuss','[\"ohplaces.jpg\"]',NULL,'masuk',5,'2022-06-24 01:14:01','2022-06-24 01:14:01',2,'pribadi'),
(180,'Cookie Run Hewan Peliharaan','Lim Woo Young','[\"hewanpeliharaan.jpg\"]',NULL,'masuk',1,'2022-08-29 21:15:11','2022-08-29 21:15:11',2,'pribadi'),
(181,'Cookie Run Tempat-tempat Misteri','Jo Joo Hee','[\"tempatmisteri.jpg\"]',NULL,'masuk',1,'2022-08-29 21:15:41','2022-08-29 21:15:41',2,'pribadi'),
(182,'Cookie Run Science Olahraga','Lim Woo Young','[\"scienceolahraga.jpg\"]',NULL,'masuk',1,'2022-08-29 21:16:08','2022-08-29 21:16:08',2,'pribadi'),
(183,'Cookie run School Science','Jo Joo Hee','[\"schoolscience.jpg\"]',NULL,'masuk',1,'2022-08-29 21:16:41','2022-08-29 21:16:41',2,'pribadi'),
(184,'Cookie Run Science Beracun','Jo Joo Hee','[\"scienceberacun.jpg\"]',NULL,'masuk',1,'2022-08-29 21:17:13','2022-08-29 21:17:13',2,'pribadi'),
(185,'Cookie Run Fenomena Horor','Jo Joo Hee','[\"fenomenahoror.jpg\"]',NULL,'masuk',1,'2022-08-29 21:17:33','2022-08-29 21:17:33',2,'pribadi'),
(186,'My Pet Giraffe','Linda Staten','[\"mypetgiraffe.jpg\"]',NULL,'cek',1,'2022-11-06 20:13:45','2022-11-06 20:13:45',2,'pribadi'),
(187,'Dino-Mummy','Mark Sperring','[\"dinomummy.jpg\"]',NULL,'order',5,'2022-11-06 20:14:24','2022-11-06 20:14:24',2,'pribadi'),
(214,'Purplicious','Victoria Kann & Elizabeth Kann','[\"Purpli.jpg\"]',NULL,'cek',5,'2022-12-08 10:30:00','2022-12-08 10:30:00',2,'pribadi'),
(215,'I Love Grandad','Jillian Harker & Daniel Howarth','[\"Lovegrandad.jpg\"]',NULL,'cek',5,'2022-12-08 10:32:17','2022-12-08 10:32:17',2,'pribadi'),
(216,'Yak and Gnu','Juliette MacIver','[\"Yak.jpg\"]',NULL,'cek',5,'2022-12-08 10:34:26','2022-12-08 10:34:26',2,'pribadi'),
(217,'Shimajiro_May','Kodomo Challenge','[\"Shi_may.jpg\"]',NULL,'masuk',5,'2022-12-08 10:36:15','2022-12-08 10:36:15',2,'pribadi'),
(218,'Shimajiro_Des','Kodomo Challenge','[\"Shi_des.jpg\"]',NULL,'masuk',5,'2022-12-08 10:37:42','2022-12-08 10:37:42',2,'pribadi'),
(219,'Shimajiro_February','Kodomo Challenge','[\"Shi_feb.jpg\"]',NULL,'masuk',5,'2022-12-08 10:39:48','2022-12-08 10:39:48',2,'pribadi'),
(220,'Shimajiro_Jan','Kodomo Challenge','[\"Shi_jan.jpg\"]',NULL,'masuk',5,'2022-12-08 10:40:49','2022-12-08 10:40:49',2,'pribadi'),
(221,'Shimajiro_April','Kodomo Challenge','[\"Shi_april.jpg\"]',NULL,'masuk',5,'2022-12-08 10:43:12','2022-12-08 10:43:12',2,'pribadi'),
(222,'Shimajiro_August','Kodomo Challenge','[\"Shimajiro_August.jpg\"]',NULL,'masuk',5,'2022-12-08 10:44:27','2022-12-08 10:44:27',2,'pribadi'),
(223,'10 Sahabat Nabi yang Dijamin Masuk Surga','Luthfi Yansyah','[\"10sahabat.jpg\"]',NULL,'cek',5,'2022-12-08 16:08:03','2022-12-08 16:08:03',2,'pribadi'),
(224,'Cerita 7 Menit Sambil Mengenal Hadits Sehari-hari','Sumenti & Devi Ardiyanti','[\"7 menit hadits.jpg\"]',NULL,'masuk',5,'2022-12-08 16:09:56','2022-12-08 16:09:56',2,'pribadi'),
(225,'Allah Ciptakan Tubuhku','Amalia Kartika Sari','[\"Allahciptakantubuhku.jpg\"]',NULL,'cek',5,'2022-12-08 16:10:30','2022-12-08 16:10:30',2,'pribadi'),
(226,'Sunnah Itu Mudah','Aan W. dan Dian K.','[\"sunnahitumudah.jpg\"]',NULL,'order',1,'2022-12-08 16:18:05','2022-12-08 16:18:05',2,'pribadi'),
(227,'Akhlak dalam Al-Quran','Aan W. dan Dian K.','[\"akhlakdalamquran.jpg\"]',NULL,'pinjam',1,'2022-12-08 16:18:47','2022-12-08 16:18:47',2,'pribadi'),
(243,'Oi Abang Oi','Armaraher','[\"abang.png\"]',NULL,'masuk',12,'2025-06-04 23:19:51','2025-06-04 23:19:51',2,'pribadi'),
(244,'Bumi','Tere Liye','[\"bumi.png\"]',NULL,'order',12,'2025-06-04 23:30:23','2025-06-04 23:30:23',2,'pribadi'),
(245,'Business for Beginners','Lara Bryan, Rose Hall','[\"business.png\"]',NULL,'masuk',5,'2025-06-04 23:33:26','2025-06-04 23:33:26',2,'pribadi'),
(246,'Ceros & Batozar','Tere Liye','[\"ceros.png\"]',NULL,'masuk',12,'2025-06-04 23:38:31','2025-06-04 23:38:31',2,'pribadi'),
(247,'Economics For Beginners','Lara Bryan, Andrew Prentice','[\"economics.png\"]',NULL,'order',5,'2025-06-04 23:41:47','2025-06-04 23:41:47',2,'pribadi'),
(248,'Hujan','Tere Liye','[\"hujan.png\"]',NULL,'masuk',12,'2025-06-04 23:42:23','2025-06-04 23:42:23',2,'pribadi'),
(249,'Iyan Bukan Anak Tengah','Armaraher','[\"iyanbkntengah.png\"]',NULL,'order',12,'2025-06-04 23:43:21','2025-06-04 23:43:21',2,'pribadi'),
(250,'Iyan (Bukan) Anak Tengah','Armaraher','[\"iyantengah.png\"]',NULL,'masuk',12,'2025-06-04 23:45:12','2025-06-04 23:45:12',2,'pribadi'),
(251,'Komet Minor','Tere Liye','[\"kometminor.png\"]',NULL,'masuk',12,'2025-06-04 23:45:50','2025-06-04 23:45:50',2,'pribadi'),
(252,'Matahari','Tere Liye','[\"matahri.png\"]',NULL,'masuk',12,'2025-06-04 23:46:38','2025-06-04 23:46:38',2,'pribadi'),
(253,'Money For Beginners','Matthew Oldham, Eddie Reynolds','[\"money.png\"]',NULL,'masuk',5,'2025-06-04 23:48:53','2025-06-04 23:48:53',2,'pribadi'),
(254,'Merayakan Kesedihan','Lilpudu','[\"sedih.png\"]',NULL,'masuk',12,'2025-06-04 23:51:04','2025-06-04 23:51:04',2,'pribadi'),
(255,'Rumah Tanpa Cahaya','Regita - Lenn Liu','[\"rumahtcahaya.png\"]',NULL,'masuk',12,'2025-06-04 23:54:38','2025-06-04 23:54:38',2,'pribadi'),
(256,'Selamat Tinggal','Tere Liye','[\"selamattinggal.png\"]',NULL,'order',12,'2025-06-04 23:55:37','2025-06-04 23:55:37',2,'pribadi'),
(257,'Sendiri','Tere Liye','[\"sendiri.png\"]',NULL,'order',12,'2025-06-04 23:55:58','2025-06-04 23:55:58',2,'pribadi'),
(258,'Ke Surga Bareng Abi','Recca','[\"IMG_0190.jpeg\"]',NULL,'masuk',1,'2025-06-06 16:46:43','2025-06-06 16:46:43',2,'pribadi'),
(259,'Jagoan Komik Cilik','Jagoan Komik Islam','[\"IMG_0194.jpeg\"]',NULL,'masuk',1,'2025-06-06 16:48:52','2025-06-06 16:48:52',2,'pribadi'),
(260,'My First What','Susanti Dominguez','[\"IMG_0192.jpeg\"]',NULL,'masuk',1,'2025-06-06 16:49:55','2025-06-06 16:49:55',2,'pribadi'),
(261,'Al-Qur’an Mengubah Dunia','Kak Freddie - Koko Andiko','[\"IMG_0193.jpeg\"]',NULL,'order',1,'2025-06-06 16:51:58','2025-06-06 16:51:58',2,'pribadi'),
(262,'Handbook Pubertas Muslimah','Tim Penulis Komupedia','[\"IMG_0191.jpeg\"]',NULL,'masuk',5,'2025-06-06 19:38:25','2025-06-06 19:38:25',2,'pribadi'),
(263,'Goldilocks & The Three Bear','Gordon Carl','[\"IMG_0195.jpeg\"]',NULL,'masuk',5,'2025-06-06 19:40:56','2025-06-06 19:40:56',2,'pribadi'),
(264,'The Bear Who Would Not Share','Oakley Graham & Lizzie Walkley','[\"IMG_0197.jpeg\"]',NULL,'masuk',5,'2025-06-06 19:43:04','2025-06-06 19:43:04',2,'pribadi'),
(265,'Wrong Way','Mark Macleod - Judith Rossell','[\"IMG_0199.jpeg\"]',NULL,'masuk',5,'2025-06-06 19:44:27','2025-06-06 19:44:27',2,'pribadi'),
(266,'Berkenalan dengan Hewan Herbivor, Karnivor dan Omnivor','Kira Seta','[\"IMG_20250607_063408_415.jpg\"]',NULL,'pinjam',5,'2025-06-07 15:46:28','2025-06-07 15:46:28',2,'pribadi'),
(267,'Mega BookHiu','Picthall and Gunzi','[\"hiumega.png\"]',NULL,'masuk',5,'2025-06-07 15:51:59','2025-06-07 15:51:59',2,'pribadi'),
(273,'The Yummy Science 4 - Pola Makan Sehat','Jin-sub Um dan Dong-su Lee','[\"ys4.png\"]',NULL,'masuk',1,'2025-06-11 19:11:52','2025-06-11 19:11:52',2,'pribadi'),
(274,'The Yummy Science 3 - Proses Pencernaan Makanan','Jin-sub Um dan Dong-su Lee','[\"ys3.png\"]',NULL,'masuk',1,'2025-06-11 19:13:16','2025-06-11 19:13:16',2,'pribadi'),
(275,'The Yummy Science 2 - Nutrisi Makanan','Jin-sub Um dan Dong-su Lee','[\"ys2.png\"]',NULL,'masuk',1,'2025-06-11 19:14:22','2025-06-11 19:14:22',2,'pribadi'),
(276,'Keluarga Super Irit Menuju Rumah Impian','E-Room & Ryu Soo hyung','[\"ksi3.png\"]',NULL,'masuk',1,'2025-06-11 19:15:30','2025-06-11 19:15:30',2,'pribadi'),
(277,'Keluarga Super Irit 100 Kiat Hemat Menjadi Kaya','Park Seh Yeol & Ryo Soo hyung','[\"ksi4.png\"]',NULL,'masuk',1,'2025-06-11 19:16:49','2025-06-11 19:16:49',2,'pribadi'),
(278,'Keluarga Super Irit Itu Irit Bukan Pelit','Storybox & Ryu Soo Hyung','[\"ksi28.png\"]',NULL,'masuk',1,'2025-06-11 19:48:19','2025-06-11 19:48:19',2,'pribadi'),
(279,'Keluarga Super Irit Bertahan Hidup Di Desa','Story Box & Ryu Soo Hyung','[\"ksi26.png\"]',NULL,'masuk',1,'2025-06-11 19:50:18','2025-06-11 19:50:18',2,'pribadi'),
(280,'Keluarga Super Irit Berkemah ala Keluarga Bindae','Yim Chang Ho & Ryu Soo Hyung','[\"ksi21.png\"]',NULL,'masuk',1,'2025-06-13 04:55:33','2025-06-13 04:55:33',2,'pribadi'),
(281,'Cookie Run Science Luar Biasa','Seoul Cultural Publisher, Inc','[\"crslb.png\"]',NULL,'masuk',1,'2025-06-13 05:15:50','2025-06-13 05:15:50',2,'pribadi'),
(282,'Hari Besar Islam','Ernawati Lilys','[\"khbi.png\"]',NULL,'masuk',1,'2025-06-13 05:47:00','2025-06-13 05:47:00',2,'pribadi'),
(283,'MasyaAllah Asyiknya Sains Alam','Aisha Shafa & Agus Willy','[\"sainsalam.png\"]',NULL,'masuk',1,'2025-06-13 05:47:54','2025-06-13 05:47:54',2,'pribadi'),
(284,'Komik Anak Muslim Berakhlak Mulia','Watiek Ideo & Nindia Maya','[\"akhlakmulia.png\"]',NULL,'masuk',1,'2025-06-13 05:49:38','2025-06-13 05:49:38',2,'pribadi'),
(285,'Komik Waktu Dalam Al-Quran','Aan W & Wawan Kungkang','[\"waktudquran.png\"]',NULL,'masuk',1,'2025-06-13 05:53:16','2025-06-13 05:53:16',2,'pribadi'),
(286,'Komik Fiqih Untuk Anak','Aan Wulandari & Athan Rustandi','[\"fiqihuanak.png\"]',NULL,'masuk',1,'2025-06-13 05:54:20','2025-06-13 05:54:20',2,'pribadi'),
(287,'Amazing Quran Stories','Nelfi Syafrina &Azurecca','[\"aqs.png\"]',NULL,'masuk',1,'2025-06-13 05:57:40','2025-06-13 05:57:40',2,'pribadi'),
(288,'Jejak Sains dalam Al Qur\'an','Mu’ammar Abdullah At-Tamimi, Lc.','[\"jejaksains1.png\"]',NULL,'masuk',1,'2025-06-13 06:02:57','2025-06-13 06:02:57',2,'pribadi'),
(289,'Jejak Sains dalam Al Qur\'an 2','Mu’ammar Abdullah At-Tamimi, Lc.','[\"jejaksains2.png\"]',NULL,'masuk',1,'2025-06-13 06:03:31','2025-06-13 06:03:31',2,'pribadi'),
(290,'Komik Peradaban Akhlak','Vbi Djenggotten','[\"peradabanakhlak.png\"]',NULL,'masuk',1,'2025-06-13 06:04:36','2025-06-13 06:04:36',2,'pribadi'),
(291,'Petualangan Menguak Misteri Ayat-Ayat Allah','Evi Marlina & Athan Rustandi','[\"misteriayat.png\"]',NULL,'masuk',1,'2025-06-13 06:05:30','2025-06-13 06:05:30',2,'pribadi');
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `remember_token` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `type` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'member',
  `poin` int(11) DEFAULT 0,
  `akses_pinjam` int(2) DEFAULT 0,
  `akses_tukar` int(2) DEFAULT 0,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=517 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES `users` WRITE;
INSERT INTO `users` VALUES 
(1,'Asri Asrianti','myname@google.com',NULL,'$2y$10$iV6ujtMiU.KpaSaGX3ZYHOoxzsgULsOBTH7I8rycUtJlOtkQbDapq',NULL,'2020-08-09 23:24:13','2020-08-09 23:24:13','asrianti',NULL,0,1,0),
(2,'Asrianti (Owner & Admin)','asrianti@gmail.com',NULL,'$2y$10$MbOXHvDMWkAmqzHj5XmSZuuw7DVxUyJI0tUrLoHBSQANxWy69hMRi','VvSNFtAuxznWZHHpEhoPOO47ubCREDG4OPbr0bDG8StE6mn4vW5lVvVLUfVS','2020-08-10 00:05:40','2022-01-12 04:16:13',NULL,'admin',194,1,2),
(3,'Fardani','fardani@gmail.com',NULL,'$2y$10$75PEVsBZSdHtaXOZjI18eOQpPuOjJJ6vG89SuF8yIEemAlPfPqt76',NULL,'2020-08-10 21:49:38','2020-12-30 07:33:23',NULL,'member',0,1,0),
(24,'Kayisa Faizaty Rajwa','kayisarajwa23@gmail.com',NULL,'$2y$10$6Ld0nksDJ/EbjrLzxLRRSeIIIPWSHny1zIi5UDsRAa9cwgH4gdLla',NULL,'2021-07-23 05:32:08','2021-07-23 05:32:08',NULL,'member',0,1,0),
(29,'Anindita Laksmi','aninditalaksmi86@gmail.com',NULL,'$2y$10$lCqvjWhKKzOK6t9IvejH2.c5754rg0iOglG/vELKXUvfk1Dua6AWi',NULL,'2021-07-31 02:25:01','2021-07-31 02:25:01',NULL,'member',0,2,0),
(30,'Sri Purnamasari Kartini','sri.pnkartini@gmail.com',NULL,'$2y$10$mJpT8V2nqja3hc0cSd5vmuaaZ5O3VG2bWsazLXwx1tuTsAuajPDeS',NULL,'2021-08-02 22:23:51','2021-08-02 22:23:51',NULL,'member',0,1,0),
(37,'Dea Inesia','mamihdea@gmail.com',NULL,'$2y$10$YcI1kUXS5fsqTlaMbOhe3eEVSRD1.oBe0f5NENLZKJcxqWxGW2JtO',NULL,'2021-10-14 23:30:03','2021-10-14 23:30:03',NULL,'member',0,1,0),
(42,'Ratna Permatasari','ratna_permatasari82@yahoo.com',NULL,'$2y$10$Lylf7ukZCui9gWPY9s/MAus5ayewqPS/s5JEHAszh.gKDZBK0RaaG',NULL,'2022-03-15 05:55:48','2022-03-15 05:55:48',NULL,'member',0,0,0),
(49,'Suci Wulandari','wulandari.suci@gmail.com',NULL,'$2y$10$rqHvZuu1n8O/c6iwYTVrYej2wZevgACFdMLCDXnLO9r79Q.WaXnVa',NULL,'2022-05-22 22:58:47','2022-05-22 22:58:47',NULL,'member',0,0,0),
(275,'Mochi','mochi@gmail.com',NULL,'$2y$10$MX/71I1zRyiAgJr0S4hC7.RgKksxGcTGx58IhgwCx/IG.xN8zotPS',NULL,'2025-05-25 23:14:38','2025-05-25 23:14:38',NULL,'admin',108,2,2),
(281,'Putri Pusvita Dewi Surya','pusvita.putri@gmail.com',NULL,'$2y$10$G2oBtpM158Lr8SgWX8afAOta6GkOrR4nsLA4x5l20JacdwGBzQ7t2',NULL,'2025-05-28 02:56:21','2025-05-28 02:56:21',NULL,'member',0,2,0),
(485,'Putri Rahayu Ningtias','putrirahayuningtias@gmail.com',NULL,'$2y$10$b5TFZ3ZlPAW9HTWeXqUEXu9YH8xZ/Put4gTSnQ84Ixe1hGsmiKvsC',NULL,'2025-10-17 18:11:07','2025-10-17 18:11:07',NULL,'member',0,2,0);
UNLOCK TABLES;

--
-- Table structure for table `adress`
--

DROP TABLE IF EXISTS `adress`;
CREATE TABLE `adress` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `jalan` varchar(300) DEFAULT NULL,
  `kelurahan` varchar(30) NOT NULL,
  `kecamatan` varchar(30) NOT NULL,
  `kota` varchar(30) NOT NULL,
  `kodepos` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `hp` varchar(30) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=45 DEFAULT CHARSET=utf8mb4;

LOCK TABLES `adress` WRITE;
INSERT INTO `adress` VALUES 
(1,'Jl. Sukawarna Baru F','Pajajaran','Cicendo','Bandung',40173,1,'2020-08-11 23:45:44','2020-08-11 23:45:44','08234637667'),
(26,'Jl Sukawarna Baru F No.11','Pajajaran','Cicendo','Bandung',40173,2,'2021-07-23 02:01:03','2021-07-23 02:01:03','08118876543'),
(28,'Rawamulya Green Bekasi Village B12','Mustikajaya','Mustikajaya','Kota Bekasi',17158,24,'2021-07-23 06:51:39','2021-07-23 06:51:39','082210811241'),
(31,'Pangkalan Jati V no.30','Cipinang Melayu','Makasar','DKI Jakarta',13620,29,'2021-07-31 03:37:21','2021-07-31 03:37:21','08176050095'),
(33,'Komp. Batan Indah Blok D58','Kademangan','Setu','Tangerang Selatan',15314,37,'2021-10-15 01:51:43','2021-10-15 01:51:43','083813659233'),
(35,'Komplek Cigadung Indah B18A','Cigadung','Karangtanjung','Pandeglang',42251,42,'2022-03-15 06:01:42','2022-03-15 06:01:42','081220007572'),
(39,'Jl. Intan IV No. 38','Sekeloa','Coblong','Kota Bandung',40134,49,'2022-05-22 23:08:40','2022-05-22 23:08:40','085624531194'),
(42,'Grand Trevista Rempoa','Rempoa','Ciputat Timur','Tangerang Selatan',15419,281,'2025-05-28 03:00:41','2025-05-28 03:00:41','08118085959'),
(44,'Cempaka Residence B39','Jaticempaka','Pondok Gede','Bekasi',17411,485,'2025-10-17 18:12:58','2025-10-17 18:12:58','081297061444');
UNLOCK TABLES;

--
-- Table structure for table `peminjam_buku`
--

DROP TABLE IF EXISTS `peminjam_buku`;
CREATE TABLE `peminjam_buku` (
  `id` int(6) NOT NULL AUTO_INCREMENT,
  `user_id` int(10) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `tanggal_kembali` varchar(30) DEFAULT NULL,
  `tanggal_pinjam` varchar(30) DEFAULT NULL,
  `buku_id` int(10) DEFAULT NULL,
  `status_peminjaman` varchar(100) DEFAULT 'pinjam',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=265 DEFAULT CHARSET=utf8mb4;

LOCK TABLES `peminjam_buku` WRITE;
INSERT INTO `peminjam_buku` VALUES 
(64,24,'2021-07-26 01:47:46','2021-07-26 01:47:46','2021-08-04','2021-07-20',33,'kembali'),
(92,29,'2021-08-01 16:30:29','2021-08-01 16:30:29','2021-08-15','2021-07-28',131,'kembali'),
(139,47,'2022-05-26 04:09:46','2022-05-26 04:09:46',NULL,'2021-07-19',21,'pinjam'),
(248,42,'2025-05-28 07:31:30','2025-05-28 07:31:30',NULL,'2025-05-28',128,'pinjam'),
(263,275,'2025-06-11 06:51:38','2025-06-11 06:51:38',NULL,'2025-06-11',227,'pinjam'),
(264,275,'2025-06-11 06:51:38','2025-06-11 06:51:38',NULL,'2025-06-11',266,'pinjam');
UNLOCK TABLES;

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
