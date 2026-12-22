const projectData = [
  {
    id:'nutriai', title:'NutriAI', label:'Personalized nutrition planner', icon:'sprout',
    photo:'nutriai', color:'#247745', category:'Web app',
    description:'A nutrition planner that builds daily and weekly menus around food preferences, allergy exclusions and personal goals. Users can save tips and share their plans from a phone.',
    stack:['React','JavaScript','Vite','Vercel'], site:'https://nutriai-wellness.vercel.app/', repo:'NutriAI',
    notes:[
      ['Planning around food preferences','I applied dietary preferences and ingredient exclusions before assembling each menu. That keeps the same rules in place for a single day and a full week.'],
      ['Testing the planner','I ran seven checks covering allergen exclusions, vegan preferences, minimum age, invalid height, saved height, and the number of days in daily and weekly plans.'],
      ['Designing for phones','I adjusted the results layout for smaller screens and added sharing and saving options.']
    ]
  },
  {
    id:'glucosense', title:'GlucoSense', label:'Python backend & ML', icon:'pulse',
    color:'#3777d8', category:'Machine learning', repo:'GlucoSense',
    description:'I built a FastAPI backend that saves optical readings in MongoDB. A React dashboard displays the signals, and a Python regression pipeline explores how they relate to glucose trends. This research demo uses simulated data and gives no medical readings.',
    stack:['Python','scikit-learn','FastAPI','MongoDB','React','TypeScript'],
    notes:[
      ['Designing the data API','I built FastAPI endpoints to store and retrieve readings in MongoDB Atlas. That gave the dashboard and the analysis pipeline access to the same measurements.'],
      ['Building the regression pipeline','I used scikit-learn to explore how optical readings, pulse and skin temperature relate to reference measurements. I tested the dashboard with synthetic data, so the demo makes no claims about clinical accuracy.'],
      ['Visualizing signals in real time','I built a React dashboard that reads a local JSON stream. In this preview, you can switch between simulated infrared and red signals, then pause the chart to inspect the waveform.']
    ]
  },
  {
    id:'vision', title:'License Plate Recognition', label:'Computer vision & OCR', icon:'scan',
    photo:'vision', color:'#b06331', category:'Computer vision',
    description:'A Python pipeline that finds a vehicle’s license plate and extracts the registration text. The interactive walkthrough uses a fictional plate to show each processing step.',
    stack:['Python','OpenCV','Tesseract OCR'],
    notes:[
      ['Locating the plate','I used OpenCV to process a vehicle image and isolate the region containing the plate before attempting text recognition.'],
      ['Why crop before recognition?','A vehicle photo can contain words on signs and stickers. Cropping helps Tesseract focus on the plate, but a poor crop can cut off part of a character.']
    ]
  },
  {
    id:'weather',title:'Weather Station',label:'Environmental monitoring',icon:'cloud',
    color:'#277ba4',category:'Embedded systems',
    description:'A compact weather station that displays temperature, humidity, pressure, light and rainfall readings on an I²C LCD. The demo uses a sample day so you can explore how the readings change.',
    stack:['Arduino','ESP8266','DHT11','BMP180','I²C'],
    notes:[
      ['Combining measurements','The DHT11 supplies temperature and humidity. The BMP180 measures pressure, while a light sensor and a rain sensor add context to those readings.'],
      ['Displaying the results','An I²C display shows measurements directly on the device. The slider in this preview simulates a full day of readings.']
    ]
  },
  {
    id:'hovercraft',title:'Arduino Hovercraft',label:'Bluetooth motion control',icon:'fan',
    color:'#7262c5',category:'Robotics',
    description:'A Bluetooth-controlled hovercraft with a brushless lift motor, DC motors for propulsion and a servo for steering. Adjust thrust and steering above to try the controls.',
    stack:['Arduino Uno','HC-05','A2212','Servo'],
    notes:[
      ['Separating lift and motion','The brushless motor supplies lift while the DC motors provide propulsion. Keeping these functions independent allows steering adjustments without changing the lift command.'],
      ['Wireless control','The Arduino receives commands over Bluetooth and translates them into motor and servo settings. The preview illustrates those controls with a simplified top view.']
    ]
  },
  {
    id:'clock',title:'FPGA Clock & Alarm',label:'Digital design in Verilog',icon:'clock',
    color:'#9b5b1d',category:'Digital systems',
    description:'A digital clock and alarm designed for the Basys 3 FPGA. I wrote the logic in Verilog and verified it in Vivado. The browser demo shows Indian Standard Time and a visual alarm test.',
    stack:['Verilog','Vivado','Basys 3'],
    notes:[
      ['Keeping time','The digital logic tracks seconds, minutes and hours. Counter rollovers are important when a minute, hour or day ends.'],
      ['Verifying the design','I used simulation in Vivado to check the design for the Basys 3 platform. The demo reproduces the display and alarm behavior in the browser.']
    ]
  },
  {
    id:'reminder',title:'Medicine Reminder',label:'Scheduled alerts & box sensing',icon:'pill',
    color:'#ca586c',category:'Embedded systems',
    description:'An ESP8266 reminder that uses a real-time clock for scheduled alerts. A light sensor detects when the box opens. Try the simulated alert and lid controls above.',
    stack:['ESP8266','DS3231','LDR','Arduino'],
    notes:[
      ['Triggering an alert','A DS3231 keeps time for scheduled alerts. A buzzer and an LED provide audible and visual signals on the physical device.'],
      ['Sensing the lid','A change in light helps detect an open box. Opening the lid can acknowledge a reminder, but it cannot confirm that someone took a dose.']
    ]
  }
];
const skills = [
  ['AI, machine learning & computer vision',['Python','scikit-learn','Regression','OpenCV','Tesseract OCR']],
  ['Languages',['Python','SQL','C++','JavaScript','TypeScript','C','Java (basic)']],
  ['APIs & databases',['FastAPI','REST APIs','MongoDB','MySQL']],
  ['Development tools',['Git','GitHub','Docker','Vercel']],
  ['Web interfaces',['React','Vite']]
];
