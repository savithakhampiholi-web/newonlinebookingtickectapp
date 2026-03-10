-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: moviebooking
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `admins`
--

DROP TABLE IF EXISTS `admins`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admins` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `city` varchar(255) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  `email` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_admins_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admins`
--

LOCK TABLES `admins` WRITE;
/*!40000 ALTER TABLE `admins` DISABLE KEYS */;
INSERT INTO `admins` VALUES (1,'Bengaluru','2026-03-09 08:02:07.229818','admin@moviebooking.com','System Admin','$2a$10$md5aN55MJQ9USPi6/Zg5ieATLOkq44nwWjxGPBN9y06mJtUHQfk9K','9999999999'),(2,'City','2026-03-10 09:38:14.530959','testadmin123@example.com','Test Admin','$2a$10$76oe.JVHpOHxa4965iXPc.r25YkwRdSW.spFF4ktvd13JwGBXsUZm','9876543210');
/*!40000 ALTER TABLE `admins` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booking_date` datetime(6) NOT NULL,
  `seat_numbers` varchar(255) NOT NULL,
  `seats` int NOT NULL,
  `total_price` decimal(10,2) NOT NULL,
  `movie_id` bigint NOT NULL,
  `show_id` bigint NOT NULL,
  `theater_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKcn3eb25korl7fnf5i5gy3mg2t` (`movie_id`),
  KEY `FK5f9847fuaqx7qe2xug4e5pky1` (`show_id`),
  KEY `FKpjkiwxae7iw6ijjfw5ybvweoe` (`theater_id`),
  KEY `FKeyog2oic85xg7hsu2je2lx3s6` (`user_id`),
  CONSTRAINT `FK5f9847fuaqx7qe2xug4e5pky1` FOREIGN KEY (`show_id`) REFERENCES `shows` (`id`),
  CONSTRAINT `FKcn3eb25korl7fnf5i5gy3mg2t` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`),
  CONSTRAINT `FKeyog2oic85xg7hsu2je2lx3s6` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKpjkiwxae7iw6ijjfw5ybvweoe` FOREIGN KEY (`theater_id`) REFERENCES `theaters` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
INSERT INTO `bookings` VALUES (1,'2026-03-09 13:09:20.113955','F9',1,399.00,1,1,1,1),(2,'2026-03-10 10:08:39.450442','A5,A6',2,1000.00,3,4,1,10);
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `movies`
--

DROP TABLE IF EXISTS `movies`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `movies` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `description` varchar(1200) DEFAULT NULL,
  `poster` varchar(2048) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `title` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `movies`
--

LOCK TABLES `movies` WRITE;
/*!40000 ALTER TABLE `movies` DISABLE KEYS */;
INSERT INTO `movies` VALUES (1,'Sci-fi thriller across deep space.','https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',399.00,'Stellar Chase'),(2,'Political drama and mystery.','https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=600&q=80',220.00,'Crimson Court'),(3,'Action','https://www.bing.com/images/search?view=detailV2&ccid=W5xUPfnP&id=BAC7A1A78EF97FAC9CE8E480D4652D496699F846&thid=OIP.W5xUPfnPh8SoqtYbBrvhQQHaE8&mediaurl=https://images.filmibeat.com/ph-big/2011/09/1317034293417668.jpg&exph=400&expw=600&q=datta%20movie%20poster%20url&ck=3D8352A2636277ACF37BFEC03731549A&idpp=rc&form=rc2idp',500.00,'datta');
/*!40000 ALTER TABLE `movies` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `shows`
--

DROP TABLE IF EXISTS `shows`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shows` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `booked_seats` varchar(2000) DEFAULT NULL,
  `show_time` datetime(6) NOT NULL,
  `total_seats` int NOT NULL,
  `movie_id` bigint NOT NULL,
  `theater_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKqdpwhiv5r3lx844pct0eudapk` (`movie_id`),
  KEY `FK2jn1xrqhda6lv56dpegfb3gvn` (`theater_id`),
  CONSTRAINT `FK2jn1xrqhda6lv56dpegfb3gvn` FOREIGN KEY (`theater_id`) REFERENCES `theaters` (`id`),
  CONSTRAINT `FKqdpwhiv5r3lx844pct0eudapk` FOREIGN KEY (`movie_id`) REFERENCES `movies` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shows`
--

LOCK TABLES `shows` WRITE;
/*!40000 ALTER TABLE `shows` DISABLE KEYS */;
INSERT INTO `shows` VALUES (1,'F9','2026-03-06 04:30:47.523094',60,1,1),(2,'','2026-03-06 08:30:47.523094',60,1,1),(3,'','2026-03-06 10:30:47.523094',60,2,2),(4,'A5,A6','2026-03-11 14:31:00.000000',4,3,1),(5,'','2026-03-11 10:10:00.000000',3,3,1);
/*!40000 ALTER TABLE `shows` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `theaters`
--

DROP TABLE IF EXISTS `theaters`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `theaters` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `city` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `theaters`
--

LOCK TABLES `theaters` WRITE;
/*!40000 ALTER TABLE `theaters` DISABLE KEYS */;
INSERT INTO `theaters` VALUES (1,'Bengaluru','Forum Mall, Koramangala','PVR Forum Mall'),(2,'Bengaluru','Garuda Mall, Magrath Road','INOX Garuda'),(3,'Bengaluru','Koramangala','The Happy Screens'),(4,'Bengaluru','bengaluru','pvr cinema'),(5,'Bengaluru','bangaluru','pvr cinema');
/*!40000 ALTER TABLE `theaters` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `city` varchar(255) NOT NULL,
  `created_at` datetime(6) NOT NULL,
  `email` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `role` enum('ADMIN','ROLE_ADMIN','ROLE_USER','USER') NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_users_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Bengaluru','2026-03-05 11:20:47.161434','admin@moviebooking.com','System Admin','$2a$10$eIlfVWB1BI32d1OAIsHdce9N3davLTwEUFKliHPyz3Mpc7MowWcPm','9999999999','ADMIN'),(2,'Bengaluru','2026-03-05 11:24:50.229421','user165449@test.com','Test User','$2a$10$YsQ3xeMmYlNU5En8D9M/jemHrUkxPdOllCiBuDin9RKJjYUOcYsai','9876543210','USER'),(3,'BAGALKOTE','2026-03-05 11:53:28.979286','adiveshgoudap@gmail.com','Adiveshgouda','$2a$10$Jo.aBug6OcAygq7vcp2eReOQfUqM8GRK0SFztZat1U3p.FerSPPMW','9036419756','USER'),(4,'Chennai','2026-03-05 16:34:52.736965','test1475644469@mail.com','Test User','$2a$10$6tlrIog7ZvpnLcEWnVDiJeB7xS8EGC6DTgwyO4ZWH57TdD5pQNfmW','9876543210','USER'),(5,'lokapur','2026-03-05 16:56:19.176732','savithakhampiholi@gmail.com','Savitha k Hampiholi','$2a$10$zjoMRBgQLnU.VL4R8dei7Ou51I/qARagGrpe7ZlAmavwhGlhsRv76','9353248102','USER'),(6,'Bengaluru','2026-03-05 17:09:17.191809','testauth_6220@mail.com','Test User2','$2a$10$G5R5gbCpOOYkvzluMWfYMu8x9FPNUhhZu7FxiWRrhKl3OTLN7TCi2','9876543211','USER'),(7,'Bengaluru','2026-03-05 17:09:23.295643','testuser_9847@mail.com','Test User','$2a$10$CiCIBqOII/2B3obF7vGHEOI.JRNzbtuSc.72HDXmK5KzC/7WrsTnm','9876543210','USER'),(8,'Bengaluru','2026-03-05 18:16:57.025293','newadmin_2816@mail.com','New Admin','$2a$10$WhArDD7d9GYOJPLbUwSeQulv2Smm8JtRsGwLn3Wtw7Zjp.psWNsl2','9123456789','ADMIN'),(9,'Pune','2026-03-09 12:37:13.311638','smoke539855@gmail.com','Smoke User','$2a$10$YaOtPlHmY9wjlMg/KvhJremnaDEbT3z7A9Djc.aBchb5INBxwTqRq','9876543210','USER'),(10,'mudhol','2026-03-09 12:38:52.746392','qwer@gmail.com','qwer','$2a$10$JMQfHLUZnqRlBQI.7rNcMe655NE4oGT3esdchoetBQ0Ao48PEjxFe','1234564321','USER'),(11,'jamkandi','2026-03-09 12:56:33.897290','mahi@gmail.com','mahesh','$2a$10$jnAYdj.hQS.yFv1rB5JcWeZM.QCR/.ioF/RmAv9h8J0/o1ncQSRF6','1234456789','USER');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-03-10 16:26:23
