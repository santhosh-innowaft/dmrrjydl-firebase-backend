import dotenv from 'dotenv';
import { PagesData } from '../models/PagesData.js';
import { PageCode } from '../models/PageCode.js';
import { firebaseConnection, getStorage } from '../config/firebaseConnection.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, existsSync } from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to backend/uploads folder (relative to firebase-backend/seed/)
const UPLOADS_PATH = join(__dirname, '..', '..', 'backend', 'uploads');

// Your SQL data converted to array
const pagesDataArray = [
    { heading: 'C Essentials', linkText: 'EssentialC.pdf', pagecode: 'cse' },
    { heading: 'Electronic materials and components', linkText: 'Electronic materials and components.pdf', pagecode: 'ece' },
    { heading: 'Electronic Devices and Circuit Theory', linkText: 'Electronic Devices and Circuit Theory.pdf', pagecode: 'ece' },
    { heading: 'BASIC ELECTRONIC COMPONENTS', linkText: 'BASIC ELECTRONIC COMPONENTS.pdf', pagecode: 'ece' },
    { heading: 'Basics of Electronic Components', linkText: 'Basics of Electronic Components.pdf', pagecode: 'ece' },
    { heading: 'Anderson And Vongpanitlerd-Network-Analysis-and-Synthesis', linkText: 'Anderson And Vongpanitlerd-Network-Analysis-and-Synthesis.pdf', pagecode: 'ece' },
    { heading: 'Applied Chemistry By Anju Rawlley', linkText: 'Applied Chemistry By Anju Rawlley.pdf', pagecode: 'general' },
    { heading: 'Applied Physics-I  By Maina Talati', linkText: 'Applied Physics-I  By Maina Talati.pdf', pagecode: 'general' },
    { heading: 'Applied Physics-II By Hussain Jeevakhan', linkText: 'Applied Physics-II By Hussain Jeevakhan.pdf', pagecode: 'general' },
    { heading: 'Organic Chemistry By David Klein', linkText: 'Organic Chemistry By David Klein.pdf', pagecode: 'general' },
    { heading: 'Environmental Science By Subrat Roy', linkText: 'Environmental Science By Subrat Roy.pdf', pagecode: 'general' },
    { heading: 'Environmental Science By Y.K.Singh', linkText: 'Environmental Science By Y.K.Singh.pdf', pagecode: 'general' },
    { heading: 'Physical Chemistry By Rober G.Mortimer', linkText: 'Physical Chemistry By Rober G.Mortimer.pdf', pagecode: 'general' },
    { heading: 'Renewable Energy Technologies By Sanjay Agarwal', linkText: 'Renewable Energy Technologies By Sanjay Agarwal.pdf', pagecode: 'general' },
    { heading: 'Mathematics-I By Deepak Singh', linkText: 'Mathematics-I By Deepak Singh.pdf', pagecode: 'general' },
    { heading: 'Mathematics-II By Garima Singh', linkText: 'Mathematics-II By Garima Singh.pdf', pagecode: 'general' },
    { heading: 'Dgital Communication By Muralidhar Kulakarni', linkText: 'Dgital Communication By Muralidhar Kulakarni.pdf', pagecode: 'ece' },
    { heading: 'Basic Mechanical Engineering by Dharmendra Singh', linkText: 'Basic Mechanical Engineering by Dharmendra Singh.pdf', pagecode: 'mech' },
    { heading: 'Thermal Engineering-I  By V.Raghavan', linkText: 'Thermal Engineering-I  By V.Raghavan.pdf', pagecode: 'mech' },
    { heading: 'Renewable Energy Technologies By Sanjay Agarwal', linkText: 'Renewable Energy Technologies By Sanjay Agarwal.pdf', pagecode: 'mech' },
    { heading: 'Engineering Mechanics and Lab By B.B.Gokaldas', linkText: 'Engineering Mechanics and Lab By B.B.Gokaldas.pdf', pagecode: 'mech' },
    { heading: 'Engineering Workshop Practice By A.K.Sarathe', linkText: 'Engineering Workshop Practice By A.K.Sarathe.pdf', pagecode: 'mech' },
    { heading: 'Digital Electronics By Menaka Yadav', linkText: 'Digital Electronics By Menaka Yadav.pdf', pagecode: 'ece' },
    { heading: 'Electric Power Transmission and Distribution By Sudheer Sharma', linkText: 'Electric Power Transmission and Distribution By Sudheer Sharma.pdf', pagecode: 'ece' },
    { heading: 'Electronics Equipment Maintenance By Chanchal Sharma', linkText: 'Electronics Equipment Maintenance By Chanchal Sharma.pdf', pagecode: 'ece' },
    { heading: 'Computer Networks (Theory & Practicals) By Brejendra Pratap Singh', linkText: 'Final-Computer Networks (Theory & Practicals) By Brejendra Pratap Singh.pdf', pagecode: 'ece' },
    { heading: 'Foundation of Digital Electronics and Logic Design-2014 By Subir Kumar Sarkar', linkText: 'Foundation of Digital Electronics and Logic Design-2014 By Subir Kumar Sarkar.pdf', pagecode: 'ece' },
    { heading: 'Foundations of Analog and Digital Electronic Circuits By Anant Agarwal', linkText: 'Foundations of Analog and Digital Electronic Circuits By Anant Agarwal.pdf', pagecode: 'ece' },
    { heading: 'Fundamental Electrical and Electronic Principles By Christopher R. Robertson', linkText: 'Fundamental Electrical and Electronic Principles By Christopher R. Robertson.pdf', pagecode: 'ece' },
    { heading: 'Fundamentals of Electrical and Electronics Engineering  By Sushan S. Mathews', linkText: 'Fundamentals of Electrical and Electronics Engineering  By Sushan S. Mathews.pdf', pagecode: 'ece' },
    { heading: 'Introduction to Electric Generation Systems By Lalit Chandra Saikia', linkText: 'Introduction to Electric Generation Systems By Lalit Chandra Saikia.pdf', pagecode: 'ece' },
    { heading: 'Pc Hardware   A beginners guide By Ron Gilster', linkText: 'Pc Hardware   A beginners guide By Ron Gilster.pdf', pagecode: 'ece' },
    { heading: 'Introduction to IT Systems By Prashan Joshi', linkText: 'Introduction to IT Systems By Prashan Joshi.pdf', pagecode: 'cse' },
    { heading: 'Introduction to DBMS Theory and Practicals By Maineni Madhu Bala', linkText: 'Introduction to DBMS Theory and Practicals By Maineni Madhu Bala.pdf', pagecode: 'cse' },
    { heading: 'Computer Programming (Theory and Practicals) By Satyendra Singh Chowhan', linkText: 'Computer Programming (Theory and Practicals) By Satyendra Singh Chowhan.pdf', pagecode: 'cse' },
    { heading: 'Data Structures By N. B Venkateswarlu', linkText: 'Data Structures By N. B Venkateswarlu.pdf', pagecode: 'cse' },
    { heading: 'Data Analysis with Microsoft Excel By Berk & Carey', linkText: 'Data Analysis with Microsoft Excel By Berk & Carey.pdf', pagecode: 'cse' },
    { heading: 'Designing for the Internet of Things By O Reilly', linkText: 'Designing for the Internet of Things By O Reilly.pdf', pagecode: 'cse' },
    { heading: 'Introduction to DBMS Theory and Practicals By Maineni Madhu Bala', linkText: 'Introduction to DBMS Theory and Practicals By Maineni Madhu Bala.pdf', pagecode: 'cse' },
    { heading: 'Internet of Things By McKency Global Institute', linkText: 'Internet of Things By McKency Global Institute.pdf', pagecode: 'cse' },
    { heading: 'Java The Complete Reference By Herbert Schildt', linkText: 'Java The Complete Reference By Herbert Schildt.pdf', pagecode: 'cse' },
    { heading: 'Mastering Photoshop for Web Design By Smashing', linkText: 'Mastering Photoshop for Web Design By Smashing.pdf', pagecode: 'cse' },
    { heading: 'Microsoft Excel 2013 step by step By Curtis D. Frye', linkText: 'Microsoft Excel 2013 step by step By Curtis D. Frye.pdf', pagecode: 'cse' },
    { heading: 'Microsoft Office Professional-2010 step by step By Microsoft', linkText: 'Microsoft Office Professional-2010 step by step By Microsoft.pdf', pagecode: 'cse' },
    { heading: 'Microsoft Word 2013 By Joan Lambert', linkText: 'Microsoft Word 2013 By Joan Lambert.pdf', pagecode: 'cse' },
    { heading: 'Ms Access 2013 Step by step By Joice Cox', linkText: 'Ms Access 2013 Step by step By Joice Cox.pdf', pagecode: 'cse' },
    { heading: 'Pc Hardware   A beginners guide By Ron Gilster', linkText: 'Pc Hardware   A beginners guide By Ron Gilster.pdf', pagecode: 'cse' },
    { heading: 'Python Programming By Rupesh Nasree', linkText: 'Python Programming By Rupesh Nasree.pdf', pagecode: 'cse' },
    { heading: 'VISUAL C#2010 By John Sharp', linkText: 'VISUAL C#2010 By John Sharp.pdf', pagecode: 'cse' },
    { heading: 'Web Design For Dummies By Lisa Sabin Wilson', linkText: 'Web Design For Dummies By Lisa Sabin Wilson.pdf', pagecode: 'cse' },
    { heading: 'Web Design with HTML and CSS Digital Classroom By Jermy Osborn', linkText: 'Web Design with HTML and CSS Digital Classroom By Jermy Osborn.pdf', pagecode: 'cse' },
    { heading: 'Web Technologies (Theory & Practical) By Raman', linkText: 'Web Technologies (Theory & Practical) By Raman.pdf', pagecode: 'cse' },
    { heading: 'Microcontrollers and Applications By Santanu Chatopadhaya', linkText: 'Microcontrollers and Applications By Santanu Chatopadhaya.pdf', pagecode: 'ece' },
    { heading: 'Free English Grammar By Marry Ansel', linkText: 'Free English Grammar By Marry Ansel.pdf', pagecode: 'general' },
    { heading: 'Thinking Skills, Critical Thinking and Problem Solving By John Butterworth', linkText: 'Thinking Skills, Critical Thinking and Problem Solving By John Butterworth.pdf', pagecode: 'general' },
    { heading: 'Object Oriented Programming in C 4th Edition', linkText: 'ObjectOrientedProgramminginC4thEdition.pdf', pagecode: 'cse' },
    { heading: 'Operating Systems', linkText: 'operating_systems_three_easy_pieces.pdf', pagecode: 'cse' },
    { heading: 'Learn Java programming', linkText: 'LearnJava.pdf', pagecode: 'cse' },
    { heading: 'Python Basics', linkText: 'python-basics-sample-chapters.pdf', pagecode: 'cse' },
    { heading: 'Java Lecturer Notes', linkText: 'javanotes5.pdf', pagecode: 'cse' },
    { heading: 'Electronics Components and Devices', linkText: 'electronics components and devices.pdf', pagecode: 'ece' },
    { heading: 'Network Analysis', linkText: 'Network Analysis.pdf', pagecode: 'ece' },
    { heading: 'Network Analysis -II', linkText: 'Network-Analysis.pdf', pagecode: 'ece' },
    { heading: 'Power Electronics', linkText: 'Power Electronics.pdf', pagecode: 'ece' },
    { heading: 'COMPUTER HARDWARE AND NETWORKING', linkText: 'DCAP105_WORKSHOP_ON_COMPUTER_HARDWARE_AND_NETWORK.pdf', pagecode: 'ece' },
    { heading: 'COMPUTER HARDWARE AND NETWORKING', linkText: 'DCAP105_WORKSHOP_ON_COMPUTER_HARDWARE_AND_NETWORK.pdf', pagecode: 'cse' },
    { heading: 'Workshop Introduction', linkText: 'Workshop Introduction.pdf', pagecode: 'mech' },
    { heading: 'Introduction to basic Manufacturing Processes and Workshop Technology', linkText: 'introduction-to-basic-manufacturing-processes-and-workshop-technology.pdf', pagecode: 'mech' },
    { heading: 'REFRIGERATION  AND AIR CONDITIOING ', linkText: 'REFRIGERATION  Air Conditioning.pdf', pagecode: 'mech' },
    { heading: 'REFRIGERATION  AND AIR CONDITIOING -1', linkText: 'REFRIGERATION  Air Conditioning.pdf', pagecode: 'mech' },
    { heading: 'THERMAL ENGINEERING', linkText: 'THERMAL-ENGINEERING.pdf', pagecode: 'mech' },
    { heading: 'Engineering Chemistry', linkText: 'Engineering-Chemistry.pdf', pagecode: 'general' },
    { heading: 'ENGINEERING PHYSICS', linkText: 'ENGINEERING PHYSICS.pdf', pagecode: 'general' },
    { heading: 'Higher Engineering Mathematics', linkText: 'Higher Engineering Mathematics.pdf', pagecode: 'general' },
    { heading: 'Engineering Mathematics Handbook', linkText: 'Engineering Mathematics Handbook.pdf', pagecode: 'general' },
    { heading: '5G Advanced Technology Evolution', linkText: '5G_Advanced_Technology_Evolution_from_a_Network_Perspective_2021_en.pdf', pagecode: 'engineering' },
    { heading: 'AI & ML DIGITAL NOTES', linkText: 'AI & ML DIGITAL NOTES.pdf', pagecode: 'engineering' },
    { heading: 'Augmented Reality and Virtual Reality', linkText: 'AR AND VR.pdf', pagecode: 'engineering' },
    { heading: 'Block chain  Technologies', linkText: 'Blockchain_Introduction_KR.pdf', pagecode: 'engineering' },
    { heading: 'Cloud Computing', linkText: 'Cloud-Computing.pdf', pagecode: 'engineering' },
    { heading: 'Cyber Security and Data  Privacy', linkText: 'cyber-security-and-data-privacy_en.PDF', pagecode: 'engineering' },
    { heading: 'Data Science and Big Data Analysis', linkText: 'data-science-and-big-data-analy-nieizv_book.pdf', pagecode: 'engineering' },
    { heading: 'Edge Computing', linkText: 'Edge computing.pdf', pagecode: 'engineering' },
    { heading: 'Emerging Technology', linkText: 'Emerging-Technology.pdf', pagecode: 'engineering' },
    { heading: 'Emerging Technology -1', linkText: 'Emerging-Technology1.pdf', pagecode: 'engineering' },
    { heading: 'Introduction to AI & ML ', linkText: 'PHerman_-_Intro_to_AI_and_ML_-_PDCSummerSchool19.pdf', pagecode: 'engineering' },
    { heading: 'MEIL-DET- Recruitment drive', linkText: 'DET-RAILONE-Drive.pdf', pagecode: 'lms' },
    { heading: 'MEIL-FLYER', linkText: 'MEIL-FLYER.pdf', pagecode: 'lms' },
    { heading: 'HL Mando Hiring', linkText: 'HL Mando Hiring.pdf', pagecode: 'lms' },
    { heading: 'Thoughtworks', linkText: 'Technical Education.pdf', pagecode: 'lms' },
    { heading: 'COMMUNICATION SKILLS', linkText: 'COMMUNICATION-SKILLS.pdf', pagecode: 'cs' },
    { heading: 'Communication Skills and Personality Development', linkText: 'Communication Skills and Personality Development-121.pdf', pagecode: 'cs' },
    { heading: 'AN INTRODUCTION Communication Skills', linkText: 'AN INTRODUCTION Communication Skills.pdf', pagecode: 'cs' },
    { heading: ' Communication Skills Part1', linkText: 'sk-1.pdf', pagecode: 'cs' },
    { heading: ' Communication Skills Part2', linkText: 'sk2.pdf', pagecode: 'cs' },
    { heading: 'Personality Development', linkText: 'Personality Development.pdf', pagecode: 'pd' },
    { heading: 'science collections', linkText: 'science collections.pdf', pagecode: 'science' },
    { heading: 'Basic-civil-engineering', linkText: 'Basic-civil-engineering.pdf', pagecode: 'civil' },
    { heading: 'Basic-Automobile-Engineering-Textbook-1', linkText: 'Basic-Automobile-Engineering-Textbook-1.pdf', pagecode: 'auto' },
    { heading: 'Ceramic Engineering', linkText: 'Ceramic Engineering.pdf', pagecode: 'civil' },
    { heading: 'Electrical & Electronics Engineering Basics', linkText: 'Electrical & Electronics Engineering Basics.pdf', pagecode: 'eee' },
    { heading: 'CHEMICAL ENGINEERING', linkText: 'CHEMICAL ENGINEERING.pdf', pagecode: 'bio' },
    { heading: 'Bio Medical Engineering fundamental', linkText: 'bme-fundamental-bronzino.pdf', pagecode: 'bio' },
    { heading: 'metallurgy-bailey', linkText: 'metallurgy-bailey.pdf', pagecode: 'metal' },
    { heading: 'SOP for Viksit Bharat 2047', linkText: '5210152_SOPforUnivs-Viksit-Bharat2047.pdf', pagecode: 'lms' },
    { heading: 'Training & Placement-Efftronics Recruitment Drive-2024 for Solution Support Engineer-For Male candidates of DEEE, DECE and DAEIE-Information', linkText: 'EFFTRONICS-POSTER.pdf', pagecode: 'lms' },
    { heading: 'AICTE PLACEMENT PORTAL', linkText: 'AICTE PLACEMENT PORTAL.pdf', pagecode: 'lms' },
    { heading: 'AI Lecture Notes', linkText: 'AI Lect Notes.pdf', pagecode: 'cse' },
    { heading: 'AI & ML DIGITAL NOTES', linkText: 'AI & ML DIGITAL NOTES.pdf', pagecode: 'cse' },
    { heading: 'Artificial Intelligence', linkText: '(R17A1204) Artificial Intelligence.pdf', pagecode: 'cse' },
    { heading: 'AI & ML DIGITAL NOTES', linkText: 'AI & ML DIGITAL NOTES.pdf', pagecode: 'ece' },
    { heading: 'Machine Drawing 3E', linkText: 'Machine Drawing 3E.pdf', pagecode: 'mech' },
    { heading: 'Web Technologies (Theory & Practical) ', linkText: 'Web Technologies (Theory & Practical).pdf', pagecode: 'cse' },
    { heading: 'Introduction to DBMS Theory and Practicals', linkText: 'Introduction to DBMS Theory and Practicals.pdf', pagecode: 'cse' },
    { heading: 'Final-Computer Networks (Theory & Practicals)', linkText: 'Final-Computer Networks (Theory & Practicals).pdf', pagecode: 'cse' },
    { heading: 'Data Structures Book', linkText: '01_Data Structures Book.pdf', pagecode: 'cse' },
    { heading: 'Python Programming', linkText: '04_Book_ Python Programming.pdf', pagecode: 'cse' },
    { heading: 'Digital Electronics', linkText: 'Digital Electronics.pdf', pagecode: 'cse' },
    { heading: 'Software Engineering', linkText: 'SoftwareEngineering-Final (2).pdf', pagecode: 'cse' },
    { heading: '', linkText: 'DIP124EN_Engineering Workshop Practice 28-02-2022.pdf', pagecode: 'mech' },
    { heading: 'Engineering Workshop Practice ', linkText: 'DIP124EN_Engineering Workshop Practice 28-02-2022.pdf', pagecode: 'mech' },
    { heading: 'Engineering Mechanics and Lab', linkText: 'DIP129EN_Engineering Mechanics and Lab 28-02-2022.pdf', pagecode: 'mech' },
    { heading: 'Fundamentals of Electrical and Electronics Engineering ', linkText: 'DIP128EN_Fundamentals of Electrical and Electronics Engineering 28-02-2022.pdf', pagecode: 'mech' },
    { heading: 'C Programming - Basics', linkText: 'Programming in C - Basics.pdf', pagecode: 'cse' },
    { heading: 'C Programming By Stephen Kochan', linkText: 'Programming in C By Stephen Kochan.pdf', pagecode: 'cse' },
    { heading: 'C LANGUAGE LEARNING ', linkText: 'LEARNING OF C LANGUAGE.pdf', pagecode: 'cse' },
    { heading: 'DBMS Theory and Practicals', linkText: 'Introduction to DBMS Theory and Practicals.pdf', pagecode: 'cse' },
    { heading: 'Computer Networks (Theory & Practicals)', linkText: 'Final-Computer Networks (Theory & Practicals).pdf', pagecode: 'cse' },
    { heading: 'Mechanical Engineering Basics', linkText: 'Basic Mechanical Engineering (1).pdf', pagecode: 'mech' },
    { heading: 'Manufacturing Engineering', linkText: 'Manufacturing Engineering.pdf', pagecode: 'mech' },
    { heading: 'Thermal Engineering -I', linkText: 'Thermal_Engineering_I_Full_book_Final.pdf', pagecode: 'mech' },
    { heading: 'Theory of Structures', linkText: 'Theory of Structures.pdf', pagecode: 'civil' },
    { heading: 'Geotechnical Engineering', linkText: 'Geotechnical Engineering.pdf', pagecode: 'civil' },
    { heading: 'Transportation Engineering', linkText: 'Transportation Engineering.pdf', pagecode: 'civil' },
    { heading: 'Surveying - Theory and Practice', linkText: 'Advanced Surveying - Theory and Practice.pdf', pagecode: 'civil' },
    { heading: 'Building Construction', linkText: 'Building Construction.pdf', pagecode: 'civil' },
    { heading: 'Building Planning and Drawing', linkText: 'Building Planning and Drawing.pdf', pagecode: 'civil' },
    { heading: 'Concrete Technology- Theory and Practice ', linkText: 'Concrete Technology- Theory and Practice (1).pdf', pagecode: 'civil' },
    { heading: 'Construction Materials and Testing ', linkText: 'Construction Materials and Testing (1).pdf', pagecode: 'civil' },
    { heading: 'Digital Communication ', linkText: 'Dgital Communication.pdf', pagecode: 'ece' },
    { heading: 'Electric Circuits and Networks', linkText: 'Electric Circuits and Networks_compressed.pdf', pagecode: 'ece' },
    { heading: 'Electronic Devices and Circuits ', linkText: 'Electronic Devices and Circuits 27-05-2024.pdf', pagecode: 'ece' },
    { heading: 'Electronics Equipment Maintenance', linkText: 'Electronics Equipment Maintenance.pdf', pagecode: 'ece' },
    { heading: ' Power Electronics Fundamentals ', linkText: 'Fundamentals of Power Electronics_compressed.pdf', pagecode: 'ece' },
    { heading: 'Mathematics-I', linkText: 'DIP119EN_Mathematics-I-Final-28-02-2022.pdf', pagecode: 'general' },
    { heading: 'Applied Chemistry ', linkText: 'DIP121EN_Applied Chemistry 28-02-2022.pdf', pagecode: 'general' },
    { heading: 'Mathematics-II ', linkText: 'DIP125EN_Mathematics-II 28-02-2022.pdf', pagecode: 'general' },
    { heading: 'Applied Physics-I ', linkText: 'DIP120EN_Applied Physics-I 28-02-2022.pdf', pagecode: 'general' },
    { heading: 'Renewable Energy Technologies', linkText: 'Renewable Energy Technologies.pdf', pagecode: 'general' },
    { heading: 'Engineering Mechanics and Lab ', linkText: 'DIP129EN_Engineering Mechanics and Lab 28-02-2022.pdf', pagecode: 'mech' },
    { heading: 'Theory of Machines & Mechanisms', linkText: 'Theory of Machines & Mechanisms_Dip_Eng_3yr.pdf', pagecode: 'mech' },
    { heading: 'Diploma Curriculum, Previous Q. Papers, Results, Placements, etc.,', linkText: 'SBTETAP, (Diploma Curiculam, Previous Q. Papers, Results etc.,).pdf', pagecode: 'polycet' },
    { heading: 'Other Learning E-Resources', linkText: 'OTHER LERN ING E_REOSURCES.pdf', pagecode: 'olr' },
    { heading: 'CAREER GUIDANCE & JOB OPPORTUNITIES', linkText: 'CAREER GUIDANCE & JOB OPPORTUNITIES.pdf', pagecode: 'lms' },
    { heading: 'JOB WEB PORTALS', linkText: 'IMPORTANT JOB PORTALS.pdf', pagecode: 'lms' },
    { heading: 'ONLINE NEWSPAPERS', linkText: 'ONLINE NEWS PAPERS.pdf', pagecode: 'onp' },
    { heading: 'OPEN ACCESS E-JOURNALS', linkText: 'FREE OPEN ACCESS JOURNALS.pdf', pagecode: 'ejournals' },
    { heading: 'ONGC Apprentices Recruitment 2025', linkText: 'ONGC Apprentices Advt_161025.pdf', pagecode: 'lms' },
    { heading: 'Railway Recruitment Board (RRB) Junior engineers-2025', linkText: 'Railway Recruitment Board-Junior Engineers-CEN-052025-notice.pdf', pagecode: 'lms' },
    { heading: 'Ordinance Factory, Medak (Telangana) Junior Technicians-2025', linkText: 'Ordinance factory, Medak; Junior_Technicians 2025.pdf', pagecode: 'lms' },
    { heading: 'ISRO Technician-B recruitment 2025', linkText: 'ISRO; Technician B.jpg', pagecode: 'lms' },
    { heading: '', linkText: '12Free E-Magazines for digital library.pdf', pagecode: 'emagazines' },
    { heading: 'RAILWAY RECRUITMENT CELL; NORTHERN RAILWAY APPRENTICES RECRUITMENT 2025', linkText: 'RAILWAY RECRUITMENT CELL-NORTHERN RAILWAY-Apprentice-Recruitment-2025.pdf', pagecode: 'lms' },
    { heading: 'FREE E-MAGAZINES (ARCHIVES)', linkText: 'Free E-Magazines for digital library.pdf', pagecode: 'emagazines' },
    { heading: 'Personality Development by Vangapally Viswandham', linkText: 'Personality Development By Vangapally Viswanadham.pdf', pagecode: 'pd' },
    { heading: 'Personality Development -- Swami Vivekananda By Ramakrishna Math', linkText: 'Personality Development - Swami Vivekananda By Ramakrishna Math.pdf', pagecode: 'pd' },
    { heading: 'Vyakthitva Vikasam (Personality Development)--Swami Vivekananda By Ramakrishna Math', linkText: 'Vyakthithwa Vikasam (Personality Development)--Swamy Vivekananda By Ramakrishna Math.pdf', pagecode: 'pd' },
    { heading: 'Gnapaka Shakti -- Chadive Paddatulu (Telugu) By P.V. Krishna Rao', linkText: 'Gnapaka Shakti-Chadive Paddatulu By  P.V.Krishna Rao.pdf', pagecode: 'pd' }
];

// Helper function to validate all files exist
const validateAllFilesExist = () => {
    const missingFiles = [];
    const validEntries = [];
    
    console.log('🔍 Validating all files exist in uploads folder...\n');
    
    for (let i = 0; i < pagesDataArray.length; i++) {
        const item = pagesDataArray[i];
        
        // Skip entries with empty heading
        if (!item.heading || item.heading.trim() === '') {
            console.log(`⏭️  [${i + 1}/${pagesDataArray.length}] Skipping entry with empty heading: ${item.linkText}`);
            continue;
        }
        
        const filePath = join(UPLOADS_PATH, item.linkText);
        
        if (!existsSync(filePath)) {
            missingFiles.push({
                index: i + 1,
                heading: item.heading,
                linkText: item.linkText
            });
        } else {
            validEntries.push(item);
        }
    }
    
    return { missingFiles, validEntries };
};

// Helper function to upload file to Firebase Storage
const uploadFileToStorage = async (filePath, linkText) => {
    try {
        const storage = getStorage();
        const bucket = storage.bucket();
        const file = bucket.file(`files/${linkText}`);
        
        // Check if file already exists in storage
        const [exists] = await file.exists();
        if (exists) {
            console.log(`   📁 File already in storage: ${linkText}`);
            return true;
        }
        
        // Read file from local filesystem
        const fileBuffer = readFileSync(filePath);
        
        // Determine content type based on file extension
        let contentType = 'application/pdf';
        if (linkText.toLowerCase().endsWith('.jpg') || linkText.toLowerCase().endsWith('.jpeg')) {
            contentType = 'image/jpeg';
        } else if (linkText.toLowerCase().endsWith('.png')) {
            contentType = 'image/png';
        }
        
        // Upload to Firebase Storage
        await file.save(fileBuffer, {
            metadata: {
                contentType: contentType,
            },
        });
        
        // Make file publicly accessible
        await file.makePublic();
        
        console.log(`   ✅ Uploaded to storage: ${linkText}`);
        return true;
    } catch (error) {
        console.error(`   ❌ Error uploading ${linkText}:`, error.message);
        return false;
    }
};

const seedPagesData = async () => {
    try {
        // Check if uploads folder exists
        if (!existsSync(UPLOADS_PATH)) {
            console.error(`❌ Uploads folder not found at: ${UPLOADS_PATH}`);
            console.log('Please ensure the backend/uploads folder exists with PDF files.');
            process.exit(1);
        }
        
        console.log(`📂 Reading files from: ${UPLOADS_PATH}\n`);
        
        // Validate all files exist BEFORE starting
        const { missingFiles, validEntries } = validateAllFilesExist();
        
        if (missingFiles.length > 0) {
            console.error('\n❌ ERROR: Missing files detected!\n');
            console.error(`Found ${missingFiles.length} missing file(s):\n`);
            missingFiles.forEach(({ index, heading, linkText }) => {
                console.error(`   [${index}] ${heading}`);
                console.error(`       Missing: ${linkText}`);
            });
            console.error(`\n⚠️  Please ensure ALL files are in: ${UPLOADS_PATH}`);
            console.error('   The script will NOT proceed until all files are present.\n');
            process.exit(1);
        }
        
        console.log(`✅ All ${validEntries.length} files found in uploads folder!\n`);
        
        // Initialize Firebase
        await firebaseConnection();
        console.log('Firebase initialized\n');
        
        // Create a cache for page codes to avoid repeated queries
        const pageCodeCache = new Map();
        
        let createdCount = 0;
        let skippedCount = 0;
        let errorCount = 0;
        let uploadedCount = 0;
        let uploadSkippedCount = 0;
        
        console.log(`📚 Starting to seed ${validEntries.length} pages data entries...\n`);
        
        // Process each page data entry
        for (let i = 0; i < validEntries.length; i++) {
            const item = validEntries[i];
            
            try {
                // Get or cache PageCode
                let pageCodeDoc;
                if (pageCodeCache.has(item.pagecode)) {
                    pageCodeDoc = pageCodeCache.get(item.pagecode);
                } else {
                    pageCodeDoc = await PageCode.findOne({ code: item.pagecode });
                    if (pageCodeDoc) {
                        pageCodeCache.set(item.pagecode, pageCodeDoc);
                    }
                }
                
                if (!pageCodeDoc) {
                    console.log(`❌ [${i + 1}/${validEntries.length}] PageCode '${item.pagecode}' not found for: ${item.heading}`);
                    errorCount++;
                    continue;
                }
                
                // Check if this linkText already exists in database
                const existing = await PagesData.findOne({ linkText: item.linkText });
                
                // Upload file to Firebase Storage
                const filePath = join(UPLOADS_PATH, item.linkText);
                const uploadSuccess = await uploadFileToStorage(filePath, item.linkText);
                
                if (uploadSuccess) {
                    uploadedCount++;
                } else {
                    uploadSkippedCount++;
                }
                
                if (existing) {
                    console.log(`⏭️  [${i + 1}/${validEntries.length}] Already exists in DB: ${item.heading.substring(0, 50)}...`);
                    skippedCount++;
                } else {
                    // Create new PagesData document
                    const created = await PagesData.create({
                        pageCodeId: pageCodeDoc._id || pageCodeDoc.id,
                        heading: item.heading,
                        linkText: item.linkText
                    });
                    
                    console.log(`✅ [${i + 1}/${validEntries.length}] Created: ${item.heading.substring(0, 50)}... (ID: ${created.id})`);
                    createdCount++;
                }
            } catch (error) {
                console.error(`❌ [${i + 1}/${validEntries.length}] Error processing '${item.heading}':`, error.message);
                errorCount++;
            }
        }
        
        console.log('\n📊 Summary:');
        console.log(`   ✅ Created: ${createdCount}`);
        console.log(`   ⏭️  Skipped: ${skippedCount}`);
        console.log(`   📤 Uploaded: ${uploadedCount}`);
        console.log(`   📤 Upload Skipped: ${uploadSkippedCount}`);
        console.log(`   ❌ Errors: ${errorCount}`);
        console.log(`   📝 Total Processed: ${validEntries.length}`);
        console.log(`\n✅ Seeding completed!`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding pages data:', error);
        process.exit(1);
    }
};

seedPagesData();

