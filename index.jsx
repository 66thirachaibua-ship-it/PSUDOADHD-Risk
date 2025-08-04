import React, { useState, useEffect } from 'react';
import { Save, History, Calculator, User, BarChart3, Download, Users, Shield, Calendar, FileSpreadsheet, Filter, Eye, TrendingUp } from 'lucide-react';

const ADHDRiskAssessmentWithAdmin = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState({});
  const [userInfo, setUserInfo] = useState({ name: '', grade: '', room: '' });
  const [results, setResults] = useState(null);
  const [savedData, setSavedData] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  
  // Admin system states
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminView, setAdminView] = useState('dashboard');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  // Simulated database with sample data
  const [publicDatabase, setPublicDatabase] = useState([
    {
      id: 1,
      name: 'สมชาย ใจดี',
      grade: 'ม.4',
      room: '1',
      R: '0.750',
      riskLevel: 'ความเสี่ยงต่ำ',
      timestamp: '2024-08-01 10:30:00',
      categoryScores: { S: 2.2, T: 2.8, Q: 3.5, P: 4.1, E: 3.8 }
    },
    {
      id: 2,
      name: 'สมหญิง รักเรียน',
      grade: 'ม.4',
      room: '2',
      R: '1.150',
      riskLevel: 'ความเสี่ยงปานกลาง',
      timestamp: '2024-08-01 11:15:00',
      categoryScores: { S: 3.8, T: 3.2, Q: 2.5, P: 2.9, E: 3.1 }
    },
    {
      id: 3,
      name: 'สมศักดิ์ วิ่งเร็ว',
      grade: 'ม.5',
      room: '1',
      R: '1.350',
      riskLevel: 'ความเสี่ยงสูง',
      timestamp: '2024-08-02 09:45:00',
      categoryScores: { S: 4.2, T: 3.9, Q: 2.1, P: 2.3, E: 2.8 }
    }
  ]);

  useEffect(() => {
    // Simulate loading data from persistent storage
    // In real implementation, this would fetch from your database
  }, []);

  const questions = [
    {
      category: "ด้านความเครียด (Stress)",
      variable: "T",
      questions: [
        "คุณรู้สึกว่าควบคุมสิ่งที่เกิดขึ้นในชีวิตประจำวันได้มากแค่ไหน?",
        "คุณรู้สึกวิตกกังวลหรือเครียดบ่อยแค่ไหนในสัปดาห์ที่ผ่านมา?",
        "คุณรู้สึกไม่สามารถรับมือกับสิ่งที่ต้องทำได้บ่อยแค่ไหน?",
        "คุณรู้สึกหงุดหงิดหรือโมโหง่ายกว่าปกติหรือไม่?",
        "คุณมีความรู้สึกเหนื่อยล้าทางใจหรือหมดไฟเป็นประจำหรือไม่?"
      ],
      options: ["ไม่เลย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ตลอดเวลา"],
      reverse: [true, false, false, false, false]
    },
    {
      category: "ด้านการใช้หน้าจอ (Screen Time)",
      variable: "S",
      questions: [
        "โดยเฉลี่ย คุณใช้เวลาหน้าจอ (มือถือ/แท็บเล็ต/คอมพิวเตอร์) วันละกี่ชั่วโมง?",
        "คุณมักใช้หน้าจอก่อนนอนภายใน 1 ชั่วโมงหรือไม่?",
        "เวลาคุณใช้มือถือ/คอมฯ รู้สึกยากที่จะหยุดหรือวางอุปกรณ์หรือไม่?",
        "การใช้หน้าจอทำให้คุณเบี่ยงเบนจากสิ่งที่ควรทำ (เช่น การบ้าน/นอน)?",
        "คุณรู้สึกไม่สบายใจหรือเครียดหากไม้ได้ใช้มือถือหรืออินเทอร์เน็ต?"
      ],
      options: [
        ["น้อยกว่า 1 ชั่วโมง", "1-2 ชั่วโมง", "2-4 ชั่วโมง", "4-6 ชั่วโมง", "มากกว่า 6 ชั่วโมง"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"]
      ]
    },
    {
      category: "ด้านคุณภาพการนอน (Sleep Quality)",
      variable: "Q",
      questions: [
        "คุณนอนหลับโดยเฉลี่ยกี่ชั่วโมงต่อคืน?",
        "คุณใช้เวลานานแค่ไหนกว่าจะหลับหลังขึ้นเตียง?",
        "คุณตื่นกลางดึกหรือตื่นก่อนเวลาโดยไม่ตั้งใจบ่อยแค่ไหน?",
        "คุณรู้สึกสดชื่นหลังตื่นนอนในตอนเช้าหรือไม่?",
        "การนอนของคุณถูกรบกวนจากสิ่งแวดล้อม/เสียง/อุปกรณ์หรือไม่?"
      ],
      options: [
        ["มากกว่า 8 ชั่วโมง", "6-8 ชั่วโมง", "5-6 ชั่วโมง", "4-5 ชั่วโมง", "น้อยกว่า 4 ชั่วโมง"],
        ["น้อยกว่า 15 นาที", "15-30 นาที", "30-45 นาที", "45-60 นาที", "มากกว่า 60 นาที"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "เกือบทุกคืน"],
        ["สดชื่นมาก", "สดชื่น", "สดชื่นน้อย", "เฉยๆ", "ไม่สดชื่นเลย"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"]
      ],
      reverse: [false, false, false, true, false]
    },
    {
      category: "ด้านการออกกำลังกาย (Physical Activity)",
      variable: "P",
      questions: [
        "คุณออกกำลังกายต่อเนื่องอย่างน้อย 30 นาทีบ่อยแค่ไหนในหนึ่งสัปดาห์?",
        "คุณเดินหรือเคลื่อนไหวร่างกาย (นอกเหนือจากนั่ง) บ่อยแค่ไหน?",
        "คุณรู้สึกกระฉับกระเฉงหลังออกกำลังกายหรือไม่?",
        "คุณมีปัญหาสุขภาพที่ขัดขวางการออกกำลังกายหรือไม่?",
        "การออกกำลังกายช่วยลดความเครียดหรือทำให้คุณมีสมาธิขึ้นหรือไม่?"
      ],
      options: [
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกวัน"],
        ["ไม่เลย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ตลอดเวลา"],
        ["ไม่เคย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ทุกครั้ง"],
        ["ทุกครั้ง", "บ่อยครั้ง", "บางครั้ง", "น้อยครั้ง", "ไม่เคย"],
        ["ไม่เคย", "น้อยครั้ง", "กลาง", "บ่อยครั้ง", "ทุกครั้ง"]
      ],
      reverse: [false, false, false, true, false]
    },
    {
      category: "ด้านสภาพแวดล้อม/ความสัมพันธ์ (Environment & Relationships)",
      variable: "E",
      questions: [
        "คุณรู้สึกว่าครอบครัวเข้าใจและรับฟังคุณหรือไม่?",
        "ความสัมพันธ์ในครอบครัว/โรงเรียนของคุณเป็นไปอย่างอบอุ่นหรือไม่?",
        "คุณมีคนที่คุณสามารถพูดคุยหรือระบายได้เมื่อเครียดหรือไม่?",
        "คุณอยู่ในสภาพแวดล้อมที่มีเสียงดัง วุ่นวาย หรือไม่เหมาะสมต่อการเรียนรู้หรือไม่?",
        "คุณรู้สึกปลอดภัยและผ่อนคลายในสถานที่ที่คุณใช้ชีวิตส่วนใหญ่หรือไม่?"
      ],
      options: [
        ["ไม่เลย", "น้อย", "กลาง", "มาก", "มากที่สุด"],
        ["เย็นชามาก", "เย็นชา", "เฉยๆ", "อบอุ่น", "อบอุ่นมาก"],
        ["ไม่เลย", "น้อยครั้ง", "บางครั้ง", "บ่อยครั้ง", "ตลอดเวลา"],
        ["อย่างมาก", "มาก", "กลาง", "น้อย", "ไม่เลย"],
        ["ไม่เลย", "น้อย", "กลาง", "มาก", "อย่างมาก"]
      ],
      reverse: [false, false, false, true, false]
    }
  ];

  const handleResponseChange = (categoryIndex, questionIndex, value) => {
    const key = ${categoryIndex}-${questionIndex};
    setResponses(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const calculateRiskScore = () => {
    const categoryScores = {};
    
    questions.forEach((category, catIndex) => {
      let totalScore = 0;
      let questionCount = 0;
      
      category.questions.forEach((_, qIndex) => {
        const key = ${catIndex}-${qIndex};
        if (responses[key] !== undefined) {
          let score = responses[key] + 1;
          
          if (category.reverse && category.reverse[qIndex]) {
            score = 6 - score;
          }
          
          totalScore += score;
          questionCount++;
        }
      });
      
      if (questionCount > 0) {
        categoryScores[category.variable] = totalScore / questionCount;
      }
    });

    const weights = {
      w1: 0.25,
      w2: 0.30,
      w3: 0.20,
      w4: 0.15,
      w5: 0.10
    };

    const S = categoryScores.S || 3;
    const T = categoryScores.T || 3;
    const Q = categoryScores.Q || 3;
    const P = categoryScores.P || 3;
    const E = categoryScores.E || 3;

    const numerator = weights.w1 * S + weights.w2 * T;
    const denominator = weights.w3 * Q + weights.w4 * P + weights.w5 * E;
    const R = Math.sqrt(numerator / denominator);

    let riskLevel, riskColor, riskDescription;

    if (R < 0.😎 {
      riskLevel = "ความเสี่ยงต่ำ";
      riskColor = "text-green-600";
      riskDescription = "ปัจจัยเสี่ยงต่อการเกิดโรคสมาธิสั้นเทียมอยู่ในระดับต่ำ ควรรักษาพฤติกรรมเชิงบวกต่อไป";
    } else if (R < 1.2) {
      riskLevel = "ความเสี่ยงปานกลาง";
      riskColor = "text-yellow-600";
      riskDescription = "ปัจจัยเสี่ยงอยู่ในระดับปานกลาง ควรปรับปรุงพฤติกรรมและติดตามอาการ";
    } else {
      riskLevel = "ความเสี่ยงสูง";
      riskColor = "text-red-600";
      riskDescription = "ปัจจัยเสี่ยงอยู่ในระดับสูง ควรปรึกษาผู้เชี่ยวชาญและปรับเปลี่ยนพฤติกรรมเร่งด่วน";
    }

    const result = {
      id: Date.now(),
      name: userInfo.name,
      grade: userInfo.grade,
      room: userInfo.room,
      R: R.toFixed(3),
      riskLevel,
      riskColor,
      riskDescription,
      categoryScores,
      weights,
      timestamp: new Date().toLocaleString('th-TH')
    };

    setResults(result);
    
    // Save to both personal history and public database
    const newSavedData = [...savedData, result];
    setSavedData(newSavedData);
    
    // Add to public database (in real app, this would be API call)
    setPublicDatabase(prev => [...prev, result]);
  };

  const resetAssessment = () => {
    setCurrentStep(0);
    setResponses({});
    setUserInfo({ name: '', grade: '', room: '' });
    setResults(null);
  };

  const adminLogin = () => {
    // Simple password check (in real app, use proper authentication)
    if (adminPassword === 'admin123') {
      setIsAdmin(true);
      setShowAdminLogin(false);
      setAdminPassword('');
    } else {
      alert('รหัสผ่านไม่ถูกต้อง');
    }
  };

  const exportToExcel = () => {
    // In real implementation, use libraries like xlsx or csv-writer
    const filteredData = getFilteredData();
    const csvContent = generateCSV(filteredData);
    
    // Simulate file download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', ADHD_Assessment_Data_${new Date().toLocaleDateString('th-TH')}.csv);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generateCSV = (data) => {
    const headers = ['ลำดับ', 'ชื่อ-นามสกุล', 'ชั้น', 'ห้อง', 'คะแนนความเสี่ยง (R)', 'ระดับความเสี่ยง',
