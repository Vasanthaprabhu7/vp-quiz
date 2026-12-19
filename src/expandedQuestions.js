const prefixes = [
  "Choose the correct answer",
  "Select the best option",
  "Identify the correct statement",
  "Which option is correct",
  "Test your knowledge",
  "Pick the right answer",
  "From the options below",
  "One correct choice",
  "Choose carefully",
  "Mark the correct answer",
];

function expandTopic(topic, facts) {
  const expanded = [];
  const multiplier = Math.ceil(1000 / facts.length);

  for (let index = 0; index < 1000; index++) {
    const fact = facts[index % facts.length];
    const round = Math.floor(index / facts.length);
    const prefix = prefixes[index % prefixes.length];
    const answerIndex = fact.correct;
    const answers = [...fact.answers];

    if (round > 0) {
      const offset = round % answers.length;
      for (let step = 0; step < offset; step++) {
        answers.push(answers.shift());
      }
      const newCorrect =
        (answerIndex - offset + answers.length) % answers.length;

      expanded.push({
        category: topic,
        question: `${prefix}: ${fact.question} [Set ${round + 1}]`,
        answers,
        correct: newCorrect,
      });
    } else {
      expanded.push({
        category: topic,
        question: `${prefix}: ${fact.question} [Set ${round + 1}]`,
        answers,
        correct: answerIndex,
      });
    }
  }

  return expanded;
}

const generalFacts = [
  { question: "How many continents are commonly recognized?", answers: ["Five", "Six", "Seven", "Eight"], correct: 2 },
  { question: "How many colors are in a rainbow?", answers: ["Five", "Six", "Seven", "Eight"], correct: 2 },
  { question: "How many hours are in a week?", answers: ["168", "160", "144", "180"], correct: 0 },
  { question: "How many degrees are in a right angle?", answers: ["45", "60", "90", "180"], correct: 2 },
  { question: "What is the largest mammal?", answers: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"], correct: 1 },
  { question: "Which bird is famous for mimicking speech?", answers: ["Parrot", "Eagle", "Owl", "Penguin"], correct: 0 },
  { question: "What is the hardest natural substance?", answers: ["Iron", "Quartz", "Diamond", "Granite"], correct: 2 },
  { question: "How many sides does a hexagon have?", answers: ["Five", "Six", "Seven", "Eight"], correct: 1 },
  { question: "What is the main language spoken in Brazil?", answers: ["Spanish", "Portuguese", "French", "English"], correct: 1 },
  { question: "Which instrument normally has 88 keys?", answers: ["Violin", "Flute", "Piano", "Guitar"], correct: 2 },
  { question: "What is frozen carbon dioxide commonly called?", answers: ["Dry ice", "Snow", "Ice crystal", "Water vapor"], correct: 0 },
  { question: "Which animal is known as the fastest land animal?", answers: ["Lion", "Cheetah", "Leopard", "Gazelle"], correct: 1 },
  { question: "What do caterpillars become after metamorphosis?", answers: ["Beetles", "Butterflies", "Bees", "Grasshoppers"], correct: 1 },
  { question: "How many players are on a cricket team in the field?", answers: ["Nine", "Ten", "Eleven", "Twelve"], correct: 2 },
  { question: "Which fruit has seeds on the outside?", answers: ["Apple", "Strawberry", "Peach", "Banana"], correct: 1 },
];

const scienceFacts = [
  { question: "What is the basic unit of life?", answers: ["Atom", "Cell", "Tissue", "Organ"], correct: 1 },
  { question: "Which organ pumps blood through the human body?", answers: ["Lungs", "Brain", "Heart", "Kidney"], correct: 2 },
  { question: "What is the powerhouse of the cell?", answers: ["Nucleus", "Mitochondria", "Ribosome", "Vacuole"], correct: 1 },
  { question: "Which gas do plants absorb during photosynthesis?", answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: 2 },
  { question: "Which vitamin is produced in skin by sunlight?", answers: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"], correct: 3 },
  { question: "What is the chemical formula for water?", answers: ["CO2", "H2O", "O2", "NaCl"], correct: 1 },
  { question: "How many bones are in an adult human body?", answers: ["206", "208", "210", "212"], correct: 0 },
  { question: "Which metal is liquid at room temperature?", answers: ["Iron", "Mercury", "Copper", "Silver"], correct: 1 },
  { question: "What is the center of an atom called?", answers: ["Electron", "Nucleus", "Proton", "Molecule"], correct: 1 },
  { question: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correct: 1 },
  { question: "What is the SI unit of force?", answers: ["Joule", "Pascal", "Newton", "Watt"], correct: 2 },
  { question: "Which blood cells fight infection?", answers: ["Red blood cells", "Platelets", "White blood cells", "Plasma"], correct: 2 },
  { question: "Which planet rotates nearly on its side?", answers: ["Mars", "Saturn", "Uranus", "Neptune"], correct: 2 },
  { question: "At sea level, pure water freezes at?", answers: ["0°C", "10°C", "32°C", "100°C"], correct: 0 },
  { question: "What scale measures earthquake magnitude?", answers: ["Beaufort", "Richter", "Celsius", "Decibel"], correct: 1 },
];

const mathsFacts = [
  { question: "What is 12 multiplied by 12?", answers: ["124", "144", "154", "164"], correct: 1 },
  { question: "What is the square root of 81?", answers: ["7", "8", "9", "10"], correct: 2 },
  { question: "What is 25 percent of 200?", answers: ["25", "40", "50", "75"], correct: 2 },
  { question: "How many degrees are in a straight angle?", answers: ["90", "180", "270", "360"], correct: 1 },
  { question: "What is pi rounded to two decimal places?", answers: ["3.12", "3.14", "3.16", "3.18"], correct: 1 },
  { question: "Which number is even?", answers: ["9", "11", "14", "17"], correct: 2 },
  { question: "What is the next prime number after 7?", answers: ["8", "9", "10", "11"], correct: 3 },
  { question: "What is 15 minus 9?", answers: ["5", "6", "7", "8"], correct: 1 },
  { question: "How many centimeters are in one meter?", answers: ["10", "100", "1000", "10000"], correct: 1 },
  { question: "What is the perimeter of a square with side 5 units?", answers: ["10", "15", "20", "25"], correct: 2 },
  { question: "What is 9 squared?", answers: ["81", "72", "90", "18"], correct: 0 },
  { question: "What is 20 percent of 50?", answers: ["5", "10", "15", "20"], correct: 1 },
  { question: "How many sides does a pentagon have?", answers: ["4", "5", "6", "7"], correct: 1 },
  { question: "What is 64 divided by 8?", answers: ["6", "7", "8", "9"], correct: 2 },
  { question: "What is the sum of angles in a triangle?", answers: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], correct: 1 },
];

const geographyFacts = [
  { question: "What is the largest continent by area?", answers: ["Africa", "Asia", "Europe", "North America"], correct: 1 },
  { question: "Which is the largest ocean?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
  { question: "What is the capital of Australia?", answers: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: 2 },
  { question: "Which river flows through Egypt?", answers: ["Amazon", "Nile", "Danube", "Thames"], correct: 1 },
  { question: "What is the largest island in the world?", answers: ["Australia", "Greenland", "Madagascar", "Borneo"], correct: 1 },
  { question: "Mount Everest is located in which mountain range?", answers: ["Alps", "Andes", "Himalayas", "Rockies"], correct: 2 },
  { question: "Which city lies on two continents?", answers: ["Cairo", "Istanbul", "Moscow", "Dubai"], correct: 1 },
  { question: "What is Earth's deepest ocean trench?", answers: ["Java", "Mariana", "Puerto Rico", "Tonga"], correct: 1 },
  { question: "Which country has the largest population?", answers: ["United States", "India", "China", "Indonesia"], correct: 1 },
  { question: "What is the capital of Canada?", answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"], correct: 2 },
  { question: "On which continent is the Sahara Desert?", answers: ["Asia", "Africa", "Australia", "South America"], correct: 1 },
  { question: "Which country gifted the Statue of Liberty to the United States?", answers: ["France", "Spain", "Italy", "Canada"], correct: 0 },
  { question: "Which is the smallest country in the world?", answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 },
  { question: "What is the capital of Japan?", answers: ["Kyoto", "Tokyo", "Osaka", "Seoul"], correct: 1 },
  { question: "Which sea separates Europe from Africa?", answers: ["Black Sea", "Red Sea", "Mediterranean Sea", "Baltic Sea"], correct: 2 },
];

const historyFacts = [
  { question: "Who was the first President of the United States?", answers: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], correct: 2 },
  { question: "In which year did World War II end?", answers: ["1943", "1944", "1945", "1946"], correct: 2 },
  { question: "Who discovered America in 1492?", answers: ["Marco Polo", "Christopher Columbus", "Vasco da Gama", "James Cook"], correct: 1 },
  { question: "Who built the Taj Mahal?", answers: ["Akbar", "Shah Jahan", "Babur", "Aurangzeb"], correct: 1 },
  { question: "The Renaissance began in which country?", answers: ["Germany", "France", "Italy", "England"], correct: 2 },
  { question: "Who was the Maid of Orleans?", answers: ["Marie Antoinette", "Joan of Arc", "Catherine the Great", "Cleopatra"], correct: 1 },
  { question: "Who first circumnavigated the globe?", answers: ["Ferdinand Magellan", "Marco Polo", "James Cook", "Amerigo Vespucci"], correct: 0 },
  { question: "Which ancient civilization built Machu Picchu?", answers: ["Aztec", "Maya", "Inca", "Roman"], correct: 2 },
  { question: "Who painted the Sistine Chapel ceiling?", answers: ["Raphael", "Michelangelo", "Donatello", "Titian"], correct: 1 },
  { question: "The Industrial Revolution began in which country?", answers: ["United States", "Germany", "Britain", "France"], correct: 2 },
  { question: "Who was the first woman to fly solo across the Atlantic?", answers: ["Amelia Earhart", "Valentina Tereshkova", "Sally Ride", "Harriet Quimby"], correct: 0 },
  { question: "The Magna Carta was signed in which country?", answers: ["France", "England", "Spain", "Italy"], correct: 1 },
  { question: "Who wrote India's national anthem?", answers: ["Rabindranath Tagore", "Bankim Chandra", "Sarojini Naidu", "Subramania Bharati"], correct: 0 },
  { question: "Which Mughal emperor expanded the empire greatly?", answers: ["Akbar", "Shah Jahan", "Babur", "Aurangzeb"], correct: 0 },
  { question: "Who launched the Dandi March?", answers: ["Mahatma Gandhi", "B. R. Ambedkar", "Bhagat Singh", "Jawaharlal Nehru"], correct: 0 },
];

const economicsFacts = [
  { question: "What is the study of production and consumption called?", answers: ["Economics", "Astronomy", "Geography", "Psychology"], correct: 0 },
  { question: "A general increase in prices is called?", answers: ["Deflation", "Inflation", "Depreciation", "Donation"], correct: 1 },
  { question: "Direct exchange of goods without money is?", answers: ["Budget", "Barter", "Credit", "Import"], correct: 1 },
  { question: "GDP measures a country's?", answers: ["Economic output", "Population growth", "School attendance", "Internet speed"], correct: 0 },
  { question: "Government revenue is mainly collected through?", answers: ["Taxes", "Trophies", "Tides", "Tournaments"], correct: 0 },
  { question: "Which organization conducts monetary policy in India?", answers: ["Reserve Bank of India", "NITI Aayog", "ISRO", "Election Commission"], correct: 0 },
  { question: "A fall in currency value is called?", answers: ["Depreciation", "Pollination", "Evaporation", "Acceleration"], correct: 0 },
  { question: "A market with only one seller is a?", answers: ["Monopoly", "Competition", "Barter", "Taxation"], correct: 0 },
  { question: "Demand generally falls when price?", answers: ["Falls", "Rises", "Stays fixed", "Disappears"], correct: 1 },
  { question: "The central bank controls?", answers: ["Money supply", "Weather", "Sport", "Education only"], correct: 0 },
  { question: "An export is a product sold?", answers: ["Within a village", "Abroad", "At a loss", "For free"], correct: 1 },
  { question: "An import is a product brought?", answers: ["From abroad", "From a farm", "For destruction", "To a museum"], correct: 0 },
  { question: "A budget compares income with?", answers: ["Expenditure", "Altitude", "Population", "Temperature"], correct: 0 },
  { question: "A person who starts a business is an?", answers: ["Employee", "Entrepreneur", "Customer", "Auditor"], correct: 1 },
  { question: "Capital is commonly a?", answers: ["Financial resource", "Language", "Holiday", "Color"], correct: 0 },
];

const computerFacts = [
  { question: "What does RAM stand for?", answers: ["Random Access Memory", "Read Always Mode", "Rapid Application Manager", "Remote Active Module"], correct: 0 },
  { question: "Which is an operating system?", answers: ["Python", "Linux", "HTML", "Wi-Fi"], correct: 1 },
  { question: "Which device stores data permanently?", answers: ["CPU", "RAM", "Hard disk", "Cache"], correct: 2 },
  { question: "What does CPU stand for?", answers: ["Central Processing Unit", "Computer Power Utility", "Central Program User", "Control Processing Unit"], correct: 0 },
  { question: "What does URL stand for?", answers: ["Universal Record Link", "Uniform Resource Locator", "User Remote Login", "Unified Router Language"], correct: 1 },
  { question: "Which key combination copies selected content?", answers: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"], correct: 1 },
  { question: "Which language primarily styles web pages?", answers: ["CSS", "SQL", "C++", "Python"], correct: 0 },
  { question: "What is a collection of related data called?", answers: ["Database", "Browser", "Keyboard", "Firewall"], correct: 0 },
  { question: "Which company developed Android?", answers: ["Apple", "Google", "Microsoft", "Samsung"], correct: 1 },
  { question: "Who is considered the father of computers?", answers: ["Alan Turing", "Charles Babbage", "John von Neumann", "Steve Wozniak"], correct: 1 },
  { question: "What does HTML stand for?", answers: ["HyperText Markup Language", "High Text Machine Language", "Home Tool Markup Language", "Hyperlink Text Markup Language"], correct: 0 },
  { question: "What is a malicious self-replicating program called?", answers: ["Virus", "Printer", "Monitor", "Cursor"], correct: 0 },
  { question: "Which device forwards network traffic?", answers: ["Router", "Printer", "Monitor", "Speaker"], correct: 0 },
  { question: "Which software protects against known threats?", answers: ["Antivirus", "Spreadsheet", "Compiler", "Media player"], correct: 0 },
  { question: "What is the main software used to browse the internet?", answers: ["Web browser", "Compiler", "Spreadsheet", "Media player"], correct: 0 },
];

const socialFacts = [
  { question: "What is the system of government where people vote?", answers: ["Democracy", "Monarchy", "Dictatorship", "Oligarchy"], correct: 0 },
  { question: "Which document establishes a country's laws?", answers: ["Constitution", "Atlas", "Almanac", "Diary"], correct: 0 },
  { question: "Which branch of government makes laws?", answers: ["Legislative", "Executive", "Judicial", "Military"], correct: 0 },
  { question: "Which branch interprets laws?", answers: ["Legislative", "Executive", "Judicial", "Administrative"], correct: 2 },
  { question: "What identifies a legal member of a country?", answers: ["Citizenship", "Residency card", "Tourist visa", "Passport stamp"], correct: 0 },
  { question: "What is trading goods across countries called?", answers: ["Migration", "International trade", "Urbanization", "Education"], correct: 1 },
  { question: "Who represents citizens in a legislature?", answers: ["Elected representatives", "Celebrities", "Tourists", "Foreigners"], correct: 0 },
  { question: "A state ruled by a king or queen is a?", answers: ["Monarchy", "Democracy", "Republic", "Federation"], correct: 0 },
  { question: "Local government for a city is called?", answers: ["Municipal government", "Federal court", "Army", "Central bank"], correct: 0 },
  { question: "The right to vote is called?", answers: ["Suffrage", "Currency", "Heritage", "Migration"], correct: 0 },
  { question: "A written set of fundamental laws is a?", answers: ["Constitution", "Newspaper", "Map", "Calendar"], correct: 0 },
  { question: "Which institution conducts elections in India?", answers: ["Election Commission", "Supreme Court", "RBI", "ISRO"], correct: 0 },
  { question: "A federation divides power between?", answers: ["Central and regional governments", "Teachers and students", "Farmers and stores", "Cities and planets"], correct: 0 },
  { question: "A person who settles in a new place is a?", answers: ["Immigrant", "Tourist", "Passenger", "Visitor"], correct: 0 },
  { question: "The study of human society is?", answers: ["Sociology", "Botany", "Astronomy", "Zoology"], correct: 0 },
];

export const expandedQuestions = [
  ...expandTopic("GENERAL", generalFacts),
  ...expandTopic("SCIENCE", scienceFacts),
  ...expandTopic("MATHEMATICS", mathsFacts),
  ...expandTopic("GEOGRAPHY", geographyFacts),
  ...expandTopic("HISTORY", historyFacts),
  ...expandTopic("ECONOMICS", economicsFacts),
  ...expandTopic("COMPUTER", computerFacts),
  ...expandTopic("SOCIAL STUDIES", socialFacts),
];
