-- phpMyAdmin SQL Dump
-- version 5.1.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: May 18, 2022 at 04:30 PM
-- Server version: 10.3.34-MariaDB-0ubuntu0.20.04.1
-- PHP Version: 7.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `CRM-MEAN-Catapult`
--

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `idLead` int(11) NOT NULL,
  `statusCustomer` varchar(150) NOT NULL DEFAULT 'New Customer',
  `removed` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `idLead`, `statusCustomer`, `removed`) VALUES
(8, 1, 'New Customer', 0),
(9, 12, 'New Customer', 0),
(10, 14, 'New Customer', 0),
(12, 11, 'New Customer', 0),
(18, 22, 'New Customer', 0),
(19, 2, 'New Customer', 0);

-- --------------------------------------------------------

--
-- Table structure for table `leadCustomerNotes`
--

CREATE TABLE `leadCustomerNotes` (
  `id` int(11) NOT NULL,
  `idLead` int(11) NOT NULL,
  `createdOn` timestamp NOT NULL DEFAULT current_timestamp(),
  `title` varchar(250) NOT NULL,
  `content` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `leadCustomerNotes`
--

INSERT INTO `leadCustomerNotes` (`id`, `idLead`, `createdOn`, `title`, `content`) VALUES
(5, 1, '2022-05-04 17:17:46', 'Titulo', 'Notes'),
(7, 1, '2022-05-04 17:30:46', 'note test 5', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation'),
(11, 1, '2022-05-04 17:33:50', 'Update 2', 'Update 2'),
(12, 1, '2022-05-04 17:37:51', 'Updated', 'Updated'),
(14, 11, '2022-05-05 15:01:53', 'Note One', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'),
(17, 14, '2022-05-13 17:11:11', 'New Note', 'Lorem Ipo'),
(18, 14, '2022-05-16 22:27:15', 'First Customer note', 'ioioidfoidf'),
(19, 3, '2022-05-18 19:19:22', 'Note One', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'),
(20, 3, '2022-05-18 19:20:09', 'Note Two', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.');

-- --------------------------------------------------------

--
-- Table structure for table `leads`
--

CREATE TABLE `leads` (
  `id` int(11) NOT NULL,
  `fullname` varchar(100) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `alternativeEmail` varchar(100) DEFAULT NULL,
  `companyName` varchar(150) NOT NULL,
  `zipcode` varchar(10) NOT NULL,
  `state` varchar(100) NOT NULL,
  `city` varchar(100) NOT NULL,
  `county` varchar(100) NOT NULL,
  `address` varchar(255) DEFAULT NULL,
  `cellphone` varchar(20) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `preferedMethodContact` varchar(150) NOT NULL,
  `status` varchar(50) NOT NULL DEFAULT 'New Lead',
  `createdOn` timestamp NOT NULL DEFAULT current_timestamp(),
  `modifiedOn` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `createdBy` int(11) NOT NULL,
  `owner` int(11) NOT NULL,
  `source` varchar(50) DEFAULT NULL,
  `specifySource` varchar(150) DEFAULT NULL,
  `contactTime` varchar(50) DEFAULT NULL,
  `aditionalInformation` text NOT NULL,
  `isCustomer` tinyint(1) NOT NULL,
  `removed` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `leads`
--

INSERT INTO `leads` (`id`, `fullname`, `email`, `alternativeEmail`, `companyName`, `zipcode`, `state`, `city`, `county`, `address`, `cellphone`, `phone`, `preferedMethodContact`, `status`, `createdOn`, `modifiedOn`, `createdBy`, `owner`, `source`, `specifySource`, `contactTime`, `aditionalInformation`, `isCustomer`, `removed`) VALUES
(1, 'John Doe', 'jdoe@email.com', '', '', '10002', 'New York', 'New York', 'New York', 'Street 98 #4545', '555-55-55', '555-44-33', 'Call in the morning', 'Converted in customer', '2022-04-22 16:26:55', '2022-05-09 17:13:15', 1, 3, 'Referral', 'Other client', '', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 1, 0),
(2, ' Amery Swift ', 'aswift@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', 'call', 'Converted in customer', '2022-04-22 16:42:49', '2022-05-16 22:28:37', 1, 1, '', 'Website', '', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Updated', 1, 0),
(3, 'Jade Pearson', 'pearson@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', '', 'New Lead', '2022-04-22 16:43:07', '2022-05-16 22:30:28', 1, 3, '', '', '', '', 0, 0),
(4, 'Fran Harvey', 'harvey@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', '', 'test', '2022-04-22 16:43:23', '2022-05-04 19:12:29', 1, 1, '', '', '', '', 0, 0),
(5, 'Shaye Alberts', 'salberts@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', '', 'test', '2022-04-22 16:43:38', '2022-05-09 17:23:21', 1, 1, '', '', '', '', 0, 0),
(6, 'Fortune Kellogg', 'fkellogg@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', '', 'test', '2022-04-22 16:43:56', '2022-05-05 15:29:41', 1, 1, '', '', '', '', 0, 0),
(11, 'John Doe', 'jdoe@email.com', '', '', '98101', 'Washington', 'Seatle', 'Seatle', 'Street 98 #4545', '555-55-55', '555-44-33', '', 'Converted in customer', '2022-05-02 20:49:46', '2022-05-09 15:28:06', 1, 1, '', '', '', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 1, 0),
(12, 'pepe', 'pepe@email.com', '', 'PEPE LTA', '10002', 'New York', 'New York', 'New York', 'Street 98 #4545', '5554433', '6665533', 'call', 'Converted in customer', '2022-05-04 21:10:45', '2022-05-09 17:19:55', 1, 2, '3D Estimator', '', '', '', 1, 0),
(14, 'Alex Coronell', 'alexcoronell@gmail.com', '', '', '98101', 'Washington', 'Seattle', 'King', '', '3186290285', '3334455', 'Email', 'Is A Customer', '2022-05-05 21:46:05', '2022-05-09 14:15:22', 1, 1, 'Is A Customer', '', '', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 1, 0),
(22, 'Britanni Conley', 'bconley@email.com', '', '', '10047', 'New York', 'New York', '', '', '(411) 492-4446', '', '', 'Converted in customer', '2022-05-11 21:56:20', '2022-05-16 22:28:20', 1, 1, '', '', NULL, '', 1, 0),
(23, 'Ivor Mcfarland', 'donec.fringilla.donec@google.net', '', '', '11235', 'New York', 'Brooklyn', 'Kings', '', '', '', '', '', '2022-05-11 21:58:02', '2022-05-11 21:58:02', 1, 1, '', '', NULL, '', 0, 0),
(24, 'Giacomo Houston', 'a.magna.lorem@hotmail.com', '', '', '98101', 'Washington', 'Seattle', 'King', '', '', '', '', '', '2022-05-11 22:00:19', '2022-05-11 22:00:19', 1, 1, '', '', NULL, '', 0, 0),
(40, 'Ivory Leach', 'magna.a.tortor@google.org', '', '', '10002', 'New York', 'New York', 'New York', '', '', '', '', '', '2022-05-12 14:03:28', '2022-05-12 14:03:28', 1, 1, '', '', NULL, '', 0, 0),
(41, 'Kenyon Alston', 'nunc.sed@aol.edu', '', '', '10047', 'New York', 'New York', '', '', '', '', '', '', '2022-05-12 14:09:46', '2022-05-12 14:09:46', 1, 1, '', '', NULL, '', 0, 0),
(42, 'Nayda Chapman', 'natoque.penatibus@yahoo.edu', '', '', '10047', 'New York', 'New York', '', '', '', '', '', '', '2022-05-12 16:28:57', '2022-05-12 16:28:57', 1, 1, 'CRM', '', NULL, '', 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `quoteEntryDoors`
--

CREATE TABLE `quoteEntryDoors` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `description` varchar(250) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteEntryDoors`
--

INSERT INTO `quoteEntryDoors` (`id`, `idQuote`, `description`, `quantity`) VALUES
(8, 9, '36x80 walk door', 3),
(9, 9, '36x80 walk door/diamond window', 2),
(10, 9, '36x80 walk door/cotagge window', 1),
(11, 9, '36x84 HD Walk-in Door', 5),
(14, 9, '48x84 HD Walk-in Door', 11),
(19, 10, '36x80 walk door', 1);

-- --------------------------------------------------------

--
-- Table structure for table `quoteExtraPanels`
--

CREATE TABLE `quoteExtraPanels` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `description` varchar(250) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteExtraPanels`
--

INSERT INTO `quoteExtraPanels` (`id`, `idQuote`, `description`, `quantity`) VALUES
(2, 9, '3\'x 46\'', 3),
(3, 9, '3\'x 26\'', 7),
(4, 9, '3\'x 51\'', 1),
(5, 10, '3\'x 26\'', 1),
(6, 10, '3\'x 46\'', 5);

-- --------------------------------------------------------

--
-- Table structure for table `quoteFrameOuts`
--

CREATE TABLE `quoteFrameOuts` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `description` varchar(250) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteFrameOuts`
--

INSERT INTO `quoteFrameOuts` (`id`, `idQuote`, `description`, `quantity`) VALUES
(4, 9, '10\' Wide - Garage Door Frame End W/O Door 11\'', 2),
(5, 9, '15\' Wide - Garage Door Frame End W/O Door 16\'', 5),
(8, 9, '20\' Wide - Garage Door Frame Side W/O Door 6\'', 1),
(9, 9, '10\' Wide - Garage Door Frame Side W/O Door 11\'', 3),
(10, 10, '10\' Wide - Garage Door Frame End W/O Door 11\'', 1);

-- --------------------------------------------------------

--
-- Table structure for table `quoteOverheadDoors`
--

CREATE TABLE `quoteOverheadDoors` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `description` varchar(250) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteOverheadDoors`
--

INSERT INTO `quoteOverheadDoors` (`id`, `idQuote`, `description`, `quantity`) VALUES
(2, 9, '6\'x6\' installed on end', 12),
(4, 9, '6\'x8\' installed on end', 1),
(5, 9, '8\'x8\' installed on end', 4),
(6, 10, '6\'x6\' installed on end', 2),
(7, 10, '12\'x12\' installed on side', 2);

-- --------------------------------------------------------

--
-- Table structure for table `quotes`
--

CREATE TABLE `quotes` (
  `id` int(11) NOT NULL,
  `idLead` int(11) NOT NULL,
  `quoteName` varchar(250) NOT NULL,
  `statusQuote` varchar(100) DEFAULT 'Generated',
  `createdBy` int(11) NOT NULL,
  `createdOn` timestamp NOT NULL DEFAULT current_timestamp(),
  `modifiedOn` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `subTotal` int(11) NOT NULL DEFAULT 0,
  `downPayment` int(11) NOT NULL DEFAULT 0,
  `grandTotal` int(11) NOT NULL DEFAULT 0,
  `removed` tinyint(1) NOT NULL DEFAULT 0,
  `buildingType` varchar(250) NOT NULL,
  `width` varchar(250) NOT NULL,
  `length` varchar(250) NOT NULL,
  `height` varchar(250) NOT NULL,
  `roofType` varchar(250) NOT NULL,
  `anchors` varchar(250) NOT NULL,
  `drawings` varchar(250) NOT NULL,
  `frameGauge` varchar(250) NOT NULL,
  `certification` tinyint(1) DEFAULT NULL,
  `certificationType` varchar(250) NOT NULL,
  `roofGauge` varchar(250) NOT NULL,
  `roofPitch` varchar(250) NOT NULL,
  `extraBraces` varchar(250) NOT NULL,
  `extraBow` varchar(250) NOT NULL,
  `wallPanelGauge` varchar(250) NOT NULL,
  `panelDirection` varchar(250) NOT NULL,
  `wainscoate` varchar(250) NOT NULL,
  `leftSide` varchar(250) NOT NULL,
  `rightSide` varchar(250) NOT NULL,
  `coloredScrews` tinyint(1) NOT NULL,
  `frontEnd` varchar(250) NOT NULL,
  `backEnd` varchar(250) NOT NULL,
  `extraEnd` varchar(250) NOT NULL,
  `buildOverFee` varchar(250) NOT NULL,
  `insulation` varchar(250) NOT NULL,
  `degreeCorners` varchar(250) NOT NULL,
  `delivery` tinyint(1) NOT NULL,
  `instalation` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quotes`
--

INSERT INTO `quotes` (`id`, `idLead`, `quoteName`, `statusQuote`, `createdBy`, `createdOn`, `modifiedOn`, `subTotal`, `downPayment`, `grandTotal`, `removed`, `buildingType`, `width`, `length`, `height`, `roofType`, `anchors`, `drawings`, `frameGauge`, `certification`, `certificationType`, `roofGauge`, `roofPitch`, `extraBraces`, `extraBow`, `wallPanelGauge`, `panelDirection`, `wainscoate`, `leftSide`, `rightSide`, `coloredScrews`, `frontEnd`, `backEnd`, `extraEnd`, `buildOverFee`, `insulation`, `degreeCorners`, `delivery`, `instalation`) VALUES
(9, 14, 'Quote Test One Updated', 'Generated', 0, '2022-05-13 15:36:31', '2022-05-18 14:03:36', 0, 0, 0, 0, 'Building', '60', '200', '20', 'A-Frame Vertical', 'Asphalt / Rock', 'Site Specific W/ Calcs', '2in. x 3in. 14Ga', 1, '120MPH/30PSF', 'Roof 26 Ga.', '3/12', '3\'', '5\'', 'Walls 29Ga', 'Horizontal', '1', 'Full side', 'Full side', 1, 'Full end', 'Full end', 'Extended Gable', 'Camper of Other', 'Roof Double Bubble', 'yes', 1, 0),
(10, 3, 'Quote Test Two', 'Generated', 0, '2022-05-18 16:49:13', '2022-05-18 16:49:13', 0, 0, 0, 0, 'Combo', '15', '35', '10', 'A-Frame Vertical', 'Interior Anchors', 'Site Specific', '2.25in. x 2.25in. 12Ga', 1, '120MPH/30PSF', 'Roof 29 Ga.', 'Custom', 'None', 'None', 'Walls 29Ga', 'Vertical', '1', 'Full side', 'Half side', 0, 'Gable Only', 'Full end', 'Gable Only', 'Nothing', 'None', 'No', 0, 1);

-- --------------------------------------------------------

--
-- Table structure for table `quoteTasks`
--

CREATE TABLE `quoteTasks` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `createdOn` timestamp NOT NULL DEFAULT current_timestamp(),
  `assignedDate` timestamp NOT NULL DEFAULT '0000-00-00 00:00:00',
  `title` varchar(250) NOT NULL,
  `description` text NOT NULL,
  `ready` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteTasks`
--

INSERT INTO `quoteTasks` (`id`, `idQuote`, `createdOn`, `assignedDate`, `title`, `description`, `ready`) VALUES
(2, 9, '2022-05-16 20:49:33', '2022-05-18 10:00:00', 'Test task Two', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam', 0),
(3, 9, '2022-05-16 22:26:39', '2022-05-19 10:00:00', 'Test task three', 'hsdjkshdsjksdhjksdhjksdhiksdh', 0),
(4, 10, '2022-05-18 19:20:30', '2022-05-19 10:00:00', 'Task One', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 0);

-- --------------------------------------------------------

--
-- Table structure for table `quoteWindows`
--

CREATE TABLE `quoteWindows` (
  `id` int(11) NOT NULL,
  `idQuote` int(11) NOT NULL,
  `description` varchar(250) NOT NULL,
  `quantity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `quoteWindows`
--

INSERT INTO `quoteWindows` (`id`, `idQuote`, `description`, `quantity`) VALUES
(4, 9, '30x30 Window Single Pane', 2),
(7, 9, '36x36 Window Double pane Grid', 5),
(8, 9, '30x53 Windows Double pane Grid', 3),
(11, 10, '36x36 Window Double pane Grid', 2),
(12, 10, '30x53 Windows Double pane Grid', 2);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(20) NOT NULL,
  `password` varchar(150) DEFAULT NULL,
  `name` varchar(50) NOT NULL,
  `surname` varchar(50) NOT NULL,
  `department` varchar(50) NOT NULL,
  `position` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `actived` tinyint(1) NOT NULL,
  `removed` tinyint(1) NOT NULL,
  `superuser` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `name`, `surname`, `department`, `position`, `email`, `actived`, `removed`, `superuser`) VALUES
(1, 'alexcoronell', '$2a$10$a9VvnlS3Goy5aYZh/7WkN.OHnA/0NSE1Uy1A1HOvW2exb/L8aNZ86', 'Alex', 'Coronell', 'IT', 'Manager', 'alexander@catapultsteel.com', 1, 0, 1),
(2, 'testUser', '$2a$10$3nJNgLWKxGE1flN9ujSdE.fTO3LyWDINcRTGRwA1D2ZgGvMKWN1aC', 'Test2', 'Test2', 'IT', 'Test', 'test@catapultsteel.com', 1, 0, 1),
(3, 'jdoe', '$2a$10$mMc8tKh1PZUs5b91vwzS9.MTvgMi3Gz25dVFhgHMBk/AnmWIRIeOi', 'John', 'Doe', 'department', 'position', 'jdoe@email.com', 1, 0, 1),
(4, 'TestUser2', '12345', 'Test22', 'Test2', 'IT', 'Salesman', 'test@testemail.com', 1, 0, 0),
(5, 'Test3', '1234567890', 'Test3', 'Test3', 'department', 'position', 'testname@email.com', 1, 0, 1),
(6, 'Test4', '234578123', 'test4', 'test4', 'Sales', 'Salesman', 'test@email.com', 1, 0, 0),
(13, 'alexcoronell2', '121215815', 'Alex', 'Coronell', 'IT', 'Manager', 'alexcoronell@gmail.com', 1, 0, 1),
(15, 'test5', '$2a$10$rEqlh/YP50mcLzgXGu9aEeNH6lTEkHhf9kYR4yAWoiRpLjXMrZdNW', 'test5', 'test5', 'Sales', 'Salesman', 'test2@email.com', 0, 1, 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_lead` (`idLead`);

--
-- Indexes for table `leadCustomerNotes`
--
ALTER TABLE `leadCustomerNotes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `id` (`id`),
  ADD KEY `idLead` (`idLead`);

--
-- Indexes for table `leads`
--
ALTER TABLE `leads`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id` (`id`),
  ADD KEY `created_by` (`createdBy`),
  ADD KEY `owner` (`owner`);

--
-- Indexes for table `quoteEntryDoors`
--
ALTER TABLE `quoteEntryDoors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `quoteExtraPanels`
--
ALTER TABLE `quoteExtraPanels`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `quoteFrameOuts`
--
ALTER TABLE `quoteFrameOuts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `quoteOverheadDoors`
--
ALTER TABLE `quoteOverheadDoors`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `quotes`
--
ALTER TABLE `quotes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `id_lead` (`idLead`);

--
-- Indexes for table `quoteTasks`
--
ALTER TABLE `quoteTasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `quoteWindows`
--
ALTER TABLE `quoteWindows`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idQuote` (`idQuote`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `id` (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `leadCustomerNotes`
--
ALTER TABLE `leadCustomerNotes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `leads`
--
ALTER TABLE `leads`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=43;

--
-- AUTO_INCREMENT for table `quoteEntryDoors`
--
ALTER TABLE `quoteEntryDoors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `quoteExtraPanels`
--
ALTER TABLE `quoteExtraPanels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `quoteFrameOuts`
--
ALTER TABLE `quoteFrameOuts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `quoteOverheadDoors`
--
ALTER TABLE `quoteOverheadDoors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `quotes`
--
ALTER TABLE `quotes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `quoteTasks`
--
ALTER TABLE `quoteTasks`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `quoteWindows`
--
ALTER TABLE `quoteWindows`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `customers`
--
ALTER TABLE `customers`
  ADD CONSTRAINT `customers_ibfk_1` FOREIGN KEY (`idLead`) REFERENCES `leads` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `leadCustomerNotes`
--
ALTER TABLE `leadCustomerNotes`
  ADD CONSTRAINT `leadCustomerNotes_ibfk_1` FOREIGN KEY (`idLead`) REFERENCES `leads` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `leads`
--
ALTER TABLE `leads`
  ADD CONSTRAINT `leads_ibfk_1` FOREIGN KEY (`owner`) REFERENCES `users` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE,
  ADD CONSTRAINT `leads_ibfk_2` FOREIGN KEY (`createdBy`) REFERENCES `users` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `quoteEntryDoors`
--
ALTER TABLE `quoteEntryDoors`
  ADD CONSTRAINT `quoteEntryDoors_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `quoteExtraPanels`
--
ALTER TABLE `quoteExtraPanels`
  ADD CONSTRAINT `quoteExtraPanels_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `quoteFrameOuts`
--
ALTER TABLE `quoteFrameOuts`
  ADD CONSTRAINT `quoteFrameOuts_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `quoteOverheadDoors`
--
ALTER TABLE `quoteOverheadDoors`
  ADD CONSTRAINT `quoteOverheadDoors_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `quotes`
--
ALTER TABLE `quotes`
  ADD CONSTRAINT `quotes_ibfk_1` FOREIGN KEY (`idLead`) REFERENCES `leads` (`id`) ON DELETE NO ACTION ON UPDATE CASCADE;

--
-- Constraints for table `quoteTasks`
--
ALTER TABLE `quoteTasks`
  ADD CONSTRAINT `quoteTasks_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `quoteWindows`
--
ALTER TABLE `quoteWindows`
  ADD CONSTRAINT `quoteWindows_ibfk_1` FOREIGN KEY (`idQuote`) REFERENCES `quotes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
