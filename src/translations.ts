export type LanguageCode = 'en' | 'ta' | 'hi' | 'te' | 'kn' | 'ml';

export interface TranslationSet {
  dashboard: string;
  symptomChecker: string;
  medicineReminder: string;
  healthReports: string;
  findDoctors: string;
  emergencySos: string;
  profileSettings: string;
  adminConsole: string;
  welcomeBack: string;
  activeSession: string;
  aiDiagnosticLive: string;
  sosEmergencyBtn: string;
  heartRate: string;
  bloodOxygen: string;
  bloodPressure: string;
  bloodSugar: string;
  stableLevel: string;
  normal: string;
  excellentSpo2: string;
  optimalRange: string;
  dailyHealthTasks: string;
  takeMorningDosage: string;
  drinkWater: string;
  logSymptomReport: string;
  wellnessIndex: string;
  wellnessBetterMsg: string;
  activeMedicationSchedule: string;
  needQuickAnalysis: string;
  describeSymptomPrompt: string;
  startSymptomChecker: string;
  disclaimer: string;
}

export const translations: Record<LanguageCode, TranslationSet> = {
  en: {
    dashboard: "Dashboard",
    symptomChecker: "Symptom Checker",
    medicineReminder: "Medicine Reminder",
    healthReports: "Health Reports",
    findDoctors: "Find Doctors",
    emergencySos: "Emergency SOS",
    profileSettings: "Profile Settings",
    adminConsole: "Admin Console",
    welcomeBack: "Welcome back",
    activeSession: "Active Session",
    aiDiagnosticLive: "AI Diagnostic Live",
    sosEmergencyBtn: "SOS EMERGENCY",
    heartRate: "Heart Rate",
    bloodOxygen: "Blood Oxygen",
    bloodPressure: "Blood Pressure",
    bloodSugar: "Blood Sugar",
    stableLevel: "Stable Level",
    normal: "Normal",
    excellentSpo2: "Excellent SpO2",
    optimalRange: "Optimal Range",
    dailyHealthTasks: "Daily Health Tasks Checklist",
    takeMorningDosage: "Take Morning Dosage",
    drinkWater: "Drink 2.5L Water today",
    logSymptomReport: "Log primary symptoms in checker",
    wellnessIndex: "Wellness Index",
    wellnessBetterMsg: "Overall health is 12% better than your last recorded session.",
    activeMedicationSchedule: "Active Medication Schedule",
    needQuickAnalysis: "Need a Quick Analysis?",
    describeSymptomPrompt: "Describe your symptoms or upload an image for immediate AI-powered clinical insights.",
    startSymptomChecker: "Start Symptom Checker",
    disclaimer: "MediSense AI Platform Disclaimer: This system does not provide medical diagnoses and is not a substitute for professional clinical advice."
  },
  ta: {
    dashboard: "டாஷ்போர்டு",
    symptomChecker: "அறிகுறி பரிசோதகர்",
    medicineReminder: "மருந்து நினைவூட்டல்",
    healthReports: "அறிக்கைகள்",
    findDoctors: "மருத்துவர்களைக் கண்டறி",
    emergencySos: "அவசர உதவி (SOS)",
    profileSettings: "சுயவிவரம்",
    adminConsole: "நிர்வாகி",
    welcomeBack: "நல்வரவு",
    activeSession: "செயலில் உள்ள அமர்வு",
    aiDiagnosticLive: "நேரடி AI கண்டறிதல்",
    sosEmergencyBtn: "அவசர ஆபத்து",
    heartRate: "இதய துடிப்பு",
    bloodOxygen: "இரத்த ஆக்ஸிஜன்",
    bloodPressure: "இரத்த அழுத்தம்",
    bloodSugar: "இரத்த சர்க்கரை அளவு",
    stableLevel: "நிலையான நிலை",
    normal: "சாதாரணமானது",
    excellentSpo2: "சிறந்த SpO2 அளவு",
    optimalRange: "சிறந்த வரம்பு",
    dailyHealthTasks: "தினசரி சுகாதார சரிபார்ப்பு பட்டியல்",
    takeMorningDosage: "காலை மருந்து உட்கொள்ளுதல்",
    drinkWater: "இன்று 2.5 லிட்டர் தண்ணீர் குடிக்கவும்",
    logSymptomReport: "அறிகுறிகளைப் பதிவு செய்யவும்",
    wellnessIndex: "ஆரோக்கிய குறியீடு",
    wellnessBetterMsg: "முந்தைய பதிவை விட ஒட்டுமொத்த ஆரோக்கியம் 12% மேம்பட்டுள்ளது.",
    activeMedicationSchedule: "செயலில் உள்ள மருந்து அட்டவணை",
    needQuickAnalysis: "விரைவான பகுப்பாய்வு தேவையா?",
    describeSymptomPrompt: "உடனடி AI மருத்துவ நுண்ணறிவுகளுக்கு உங்கள் அறிகுறிகளை விவரிக்கவும் அல்லது படத்தைப் பதிவேற்றவும்.",
    startSymptomChecker: "அறிகுறி பரிசோதனையைத் தொடங்கு",
    disclaimer: "அறிவிப்பு: இந்த அமைப்பு மருத்துவ நோயறிதலை வழங்காது மற்றும் தொழில்முறை மருத்துவ ஆலோசனைக்கு மாற்றாகாது."
  },
  hi: {
    dashboard: "डैशबोर्ड",
    symptomChecker: "लक्षण जाँच",
    medicineReminder: "दवाई रिमाइंडर",
    healthReports: "स्वास्थ्य रिपोर्ट",
    findDoctors: "डॉक्टर खोजें",
    emergencySos: "आपातकालीन SOS",
    profileSettings: "प्रोफाइल सेटिंग",
    adminConsole: "एडमिन कंसोल",
    welcomeBack: "स्वागत है",
    activeSession: "सक्रिय सत्र",
    aiDiagnosticLive: "लाइव एआई डायग्नोस्टिक",
    sosEmergencyBtn: "आपातकालीन सहायता",
    heartRate: "हार्ट रेट",
    bloodOxygen: "ऑक्सीजन स्तर",
    bloodPressure: "रक्तचाप",
    bloodSugar: "ब्लड शुगर",
    stableLevel: "स्थिर स्तर",
    normal: "सामान्य",
    excellentSpo2: "उत्कृष्ट SpO2",
    optimalRange: "इष्टतम सीमा",
    dailyHealthTasks: "दैनिक स्वास्थ्य कार्य",
    takeMorningDosage: "सुबह की दवा लें",
    drinkWater: "आज 2.5 लीटर पानी पिएं",
    logSymptomReport: "लक्षण रिपोर्ट दर्ज करें",
    wellnessIndex: "कल्याण सूचकांक",
    wellnessBetterMsg: "आपका समग्र स्वास्थ्य पिछली बार की तुलना में 12% बेहतर है।",
    activeMedicationSchedule: "सक्रिय दवा अनुसूची",
    needQuickAnalysis: "त्वरित विश्लेषण की आवश्यकता है?",
    describeSymptomPrompt: "त्वरित एआई-संचालित नैदानिक ​​अंतर्दृष्टि के लिए अपने लक्षणों का वर्णन करें या एक छवि अपलोड करें।",
    startSymptomChecker: "लक्षण जांचकर्ता शुरू करें",
    disclaimer: "अस्वीकरण: यह प्रणाली नैदानिक निदान प्रदान नहीं करती है और पेशेवर चिकित्सा सलाह का विकल्प नहीं है।"
  },
  te: {
    dashboard: "డ్యాష్‌బోర్డ్",
    symptomChecker: "లక్షణాల తనిఖీ",
    medicineReminder: "మందుల రిమైండర్",
    healthReports: "ఆరోగ్య నివేదికలు",
    findDoctors: "వైద్యులను వెతకండి",
    emergencySos: "అత్యవసర SOS",
    profileSettings: "ప్రొఫైల్ సెట్టింగులు",
    adminConsole: "అడ్మిన్ కన్సోల్",
    welcomeBack: "స్వాగతం",
    activeSession: "క్రియాశీల సెషన్",
    aiDiagnosticLive: "లైవ్ AI విశ్లేషణ",
    sosEmergencyBtn: "అత్యవసర రక్షణ",
    heartRate: "గుండె కొట్టుకునే వేగం",
    bloodOxygen: "రక్తంలో ఆక్సిజన్",
    bloodPressure: "రక్తపోటు",
    bloodSugar: "రక్తంలో చక్కెర",
    stableLevel: "స్థిరమైన స్థాయి",
    normal: "సాధారణం",
    excellentSpo2: "అద్భుతమైన SpO2",
    optimalRange: "సరైన పరిధి",
    dailyHealthTasks: "రోజువారీ ఆరోగ్య పనుల జాబితా",
    takeMorningDosage: "ఉదయం మందులు తీసుకోండి",
    drinkWater: "ఈరోజు 2.5 లీటర్ల నీరు త్రాగండి",
    logSymptomReport: "లక్షణాలను నమోదు చేయండి",
    wellnessIndex: "ఆరోగ్య సూచిక",
    wellnessBetterMsg: "మీ మునుపటి సెషన్ కంటే మొత్తం ఆరోగ్యం 12% మెరుగ్గా ఉంది.",
    activeMedicationSchedule: "క్రియాశీల మందుల పట్టిక",
    needQuickAnalysis: "త్వరిత విశ్లేషణ కావాలా?",
    describeSymptomPrompt: "తక్షణ AI వైద్య అంతర్దృష్టుల కోసం మీ లక్షణాలను వివరించండి లేదా ఒక చిత్రాన్ని అప్‌లోడ్ చేయండి.",
    startSymptomChecker: "లక్షణాల తనిఖీని ప్రారంభించండి",
    disclaimer: "గమనిక: ఈ వ్యవస్థ వైద్య నిర్ధారణలను అందించదు మరియు వృత్తిపరమైన వైద్య సలహాకు ప్రత్యామ్నాయం కాదు."
  },
  kn: {
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    symptomChecker: "ಲಕ್ಷಣ ತಪಾಸಕ",
    medicineReminder: "ಔಷಧಿ ಜ್ಞಾಪನೆ",
    healthReports: "ಆರೋಗ್ಯ ವರದಿಗಳು",
    findDoctors: "ವೈದ್ಯರನ್ನು ಹುಡುಕಿ",
    emergencySos: "ತುರ್ತು SOS",
    profileSettings: "ಪ್ರೊಫೈಲ್ ಸೆಟ್ಟಿಂಗ್ಸ್",
    adminConsole: "ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್",
    welcomeBack: "ಸ್ವಾಗತ",
    activeSession: "ಸಕ್ರಿಯ ಸೆಷನ್",
    aiDiagnosticLive: "ಲೈವ್ AI ರೋಗನಿರ್ಣಯ",
    sosEmergencyBtn: "ತುರ್ತು ಸಹಾಯ",
    heartRate: "ಹೃದಯ ಬಡಿತ",
    bloodOxygen: "ರಕ್ತದ ಆಕ್ಸಿಜನ್",
    bloodPressure: "ರಕ್ತದೊತ್ತಡ",
    bloodSugar: "ರಕ್ತದ ಸಕ್ಕರೆ",
    stableLevel: "ಸ್ಥಿರ ಮಟ್ಟ",
    normal: "ಸಾಮಾನ್ಯ",
    excellentSpo2: "ಉತ್ತಮ SpO2",
    optimalRange: "ಸೂಕ್ತ ಶ್ರೇಣಿ",
    dailyHealthTasks: "ದೈನಂದಿನ ಆರೋಗ್ಯ ಕಾರ್ಯಗಳ ಪಟ್ಟಿ",
    takeMorningDosage: "ಬೆಳಗಿನ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳಿ",
    drinkWater: "ಇಂದು 2.5 ಲೀಟರ್ ನೀರು ಕುಡಿಯಿರಿ",
    logSymptomReport: "ಲಕ್ಷಣಗಳನ್ನು ದಾಖಲಿಸಿ",
    wellnessIndex: "ಆರೋಗ್ಯ ಸೂಚ್ಯಂಕ",
    wellnessBetterMsg: "ಕಳೆದ ಸೆಷನ್‌ಗೆ ಹೋಲಿಸಿದರೆ ಒಟ್ಟಾರೆ ಆರೋಗ್ಯ 12% ಸುಧಾರಿಸಿದೆ.",
    activeMedicationSchedule: "ಸಕ್ರಿಯ ಔಷಧಿಗಳ ವೇಳಾಪಟ್ಟಿ",
    needQuickAnalysis: "ತ್ವರಿತ ವಿಶ್ಲೇಷಣೆ ಬೇಕೇ?",
    describeSymptomPrompt: "ತಕ್ಷಣದ AI ವೈದ್ಯಕೀಯ ಒಳನೋಟಗಳಿಗಾಗಿ ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಚಿತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ.",
    startSymptomChecker: "ಲಕ್ಷಣ ತಪಾಸಕ ಪ್ರಾರಂಭಿಸಿ",
    disclaimer: "ಹಕ್ಕುತ್ಯಾಗ: ಈ ವ್ಯವಸ್ಥೆಯು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವನ್ನು ಒದಗಿಸುವುದಿಲ್ಲ ಮತ್ತು ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ."
  },
  ml: {
    dashboard: "ഡാഷ്‌ബോർഡ്",
    symptomChecker: "രോഗലക്ഷണ പരിശോധന",
    medicineReminder: "മരുന്ന് ഓർമ്മപ്പെടുത്തൽ",
    healthReports: "ആരോഗ്യ റിപ്പോർട്ടുകൾ",
    findDoctors: "ഡോക്ടറെ കണ്ടെത്തുക",
    emergencySos: "അടിയന്തിര SOS",
    profileSettings: "പ്രൊഫൈൽ ക്രമീകരണങ്ങൾ",
    adminConsole: "അഡ്മിൻ പാനൽ",
    welcomeBack: "സ്വാഗതം",
    activeSession: "സജീവ സെഷൻ",
    aiDiagnosticLive: "ലൈവ് AI ഡയഗ്നോസ്റ്റിക്",
    sosEmergencyBtn: "അടിയന്തിര സഹായം",
    heartRate: "ഹൃദയമിടിപ്പ്",
    bloodOxygen: "രക്തത്തിലെ ഓക്സിജൻ",
    bloodPressure: "രക്തസമ്മർദ്ദം",
    bloodSugar: "രക്തത്തിലെ പഞ്ചസാര",
    stableLevel: "സ്ഥിരമായ നില",
    normal: "സാധാരണ നില",
    excellentSpo2: "മികച്ച SpO2",
    optimalRange: "അനുയോജ്യമായ പരിധി",
    dailyHealthTasks: "ദിനചര്യ ആരോഗ്യ പരിശോധനകൾ",
    takeMorningDosage: "രാവിലെ മരുന്ന് കഴിക്കുക",
    drinkWater: "ഇന്ന് 2.5 ലിറ്റർ വെള്ളം കുടിക്കുക",
    logSymptomReport: "ലക്ഷണങ്ങൾ രേഖപ്പെടുത്തുക",
    wellnessIndex: "ആരോഗ്യ സൂചിക",
    wellnessBetterMsg: "കഴിഞ്ഞ തവണയേക്കാൾ നിങ്ങളുടെ പൊതുവായ ആരോഗ്യം 12% മെച്ചപ്പെട്ടിട്ടുണ്ട്.",
    activeMedicationSchedule: "സജീവമായ മരുന്നുകളുടെ പട്ടിക",
    needQuickAnalysis: "വേഗത്തിലുള്ള വിശകലനം വേണോ?",
    describeSymptomPrompt: "പെട്ടെന്നുള്ള എഐ ആരോഗ്യ വിവരങ്ങൾക്കായി രോഗലക്ഷണങ്ങൾ വിവരിക്കുകയോ ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുകയോ ചെയ്യുക.",
    startSymptomChecker: "രോഗലക്ഷണ പരിശോധന ആരംഭിക്കുക",
    disclaimer: "നിരാകരണം: ഈ സംവിധാനം ഒരു നിശ്ചിത മെഡിക്കൽ രോഗനിർണ്ണയം നൽകുന്നില്ല, കൂടാതെ ഇത് പ്രൊഫഷണൽ ക്ലിനിക്കൽ ഉപദേശത്തിന് പകരമല്ല."
  }
};

export const languageNames: Record<LanguageCode, string> = {
  en: "English",
  ta: "தமிழ் (Tamil)",
  hi: "हिन्दी (Hindi)",
  te: "తెలుగు (Telugu)",
  kn: "ಕನ್ನಡ (Kannada)",
  ml: "മലയാളം (Malayalam)"
};
