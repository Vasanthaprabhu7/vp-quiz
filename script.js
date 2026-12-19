const questions = [
  {
    category: "GEOGRAPHY",
    question: "What is the largest continent by area?",
    answers: ["Africa", "Asia", "Europe", "North America"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "Which is the longest river in the world?",
    answers: ["Amazon", "Nile", "Ganges", "Yangtze"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "What is the capital of Japan?",
    answers: ["Kyoto", "Tokyo", "Osaka", "Seoul"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which gas do plants absorb from the atmosphere?",
    answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "What is the chemical symbol for gold?",
    answers: ["Ag", "Au", "Gd", "Go"],
    correct: 1
  },
  {
    category: "HISTORY",
    question: "Who was the first President of the United States?",
    answers: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"],
    correct: 2
  },
  {
    category: "INDIA",
    question: "Which city is the capital of India?",
    answers: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "How many players from one team are on the field in cricket?",
    answers: ["Nine", "Ten", "Eleven", "Twelve"],
    correct: 2
  },
  {
    category: "LITERATURE",
    question: "Who wrote the play Romeo and Juliet?",
    answers: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "How many days are in a leap year?",
    answers: ["365", "366", "364", "360"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which planet is known as the Red Planet?",
    answers: ["Venus", "Mars", "Jupiter", "Mercury"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "What is the largest planet in our solar system?",
    answers: ["Earth", "Saturn", "Neptune", "Jupiter"],
    correct: 3
  },
  {
    category: "SCIENCE",
    question: "What is the chemical formula for water?",
    answers: ["CO2", "H2O", "O2", "NaCl"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which organ pumps blood through the human body?",
    answers: ["Lungs", "Brain", "Heart", "Kidney"],
    correct: 2
  },
  {
    category: "GEOGRAPHY",
    question: "Which is the largest ocean in the world?",
    answers: ["Atlantic", "Indian", "Pacific", "Arctic"],
    correct: 2
  },
  {
    category: "GEOGRAPHY",
    question: "What is the capital of Australia?",
    answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correct: 2
  },
  {
    category: "GEOGRAPHY",
    question: "The Great Pyramid of Giza is in which country?",
    answers: ["Mexico", "Egypt", "Greece", "India"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "How many continents are commonly recognized?",
    answers: ["Five", "Six", "Seven", "Eight"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "Which country gifted the Statue of Liberty to the United States?",
    answers: ["France", "Spain", "Italy", "Canada"],
    correct: 0
  },
  {
    category: "HISTORY",
    question: "In which year did World War II end?",
    answers: ["1943", "1944", "1945", "1946"],
    correct: 2
  },
  {
    category: "HISTORY",
    question: "Who discovered America in 1492?",
    answers: ["Marco Polo", "Christopher Columbus", "Vasco da Gama", "James Cook"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "What is the national currency of India?",
    answers: ["Dollar", "Rupee", "Taka", "Riyal"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "Who is known as the Father of the Indian Constitution?",
    answers: ["Jawaharlal Nehru", "Mahatma Gandhi", "B. R. Ambedkar", "Sardar Patel"],
    correct: 2
  },
  {
    category: "INDIA",
    question: "Which festival is known as the Festival of Lights?",
    answers: ["Holi", "Diwali", "Pongal", "Eid"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "How many rings are on the Olympic flag?",
    answers: ["Four", "Five", "Six", "Seven"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "In which sport would you perform a slam dunk?",
    answers: ["Football", "Tennis", "Basketball", "Volleyball"],
    correct: 2
  },
  {
    category: "SPORTS",
    question: "Which country won the first Cricket World Cup?",
    answers: ["Australia", "India", "West Indies", "England"],
    correct: 2
  },
  {
    category: "LITERATURE",
    question: "Who wrote the Harry Potter series?",
    answers: ["J. R. R. Tolkien", "J. K. Rowling", "C. S. Lewis", "Roald Dahl"],
    correct: 1
  },
  {
    category: "LITERATURE",
    question: "What is Sherlock Holmes's profession?",
    answers: ["Doctor", "Detective", "Lawyer", "Scientist"],
    correct: 1
  },
  {
    category: "TECHNOLOGY",
    question: "What does CPU stand for?",
    answers: ["Central Processing Unit", "Computer Power Utility", "Central Program User", "Control Processing Unit"],
    correct: 0
  },
  {
    category: "TECHNOLOGY",
    question: "Who founded Microsoft?",
    answers: ["Steve Jobs", "Bill Gates", "Larry Page", "Elon Musk"],
    correct: 1
  },
  {
    category: "ARTS",
    question: "Who painted the Mona Lisa?",
    answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
    correct: 2
  },
  {
    category: "FOOD",
    question: "Which fruit has its seeds on the outside?",
    answers: ["Apple", "Strawberry", "Peach", "Banana"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "What is the hardest natural substance?",
    answers: ["Iron", "Quartz", "Diamond", "Granite"],
    correct: 2
  },
  {
    category: "GENERAL",
    question: "How many sides does a hexagon have?",
    answers: ["Five", "Six", "Seven", "Eight"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "What is the main language spoken in Brazil?",
    answers: ["Spanish", "Portuguese", "French", "English"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "Which instrument has 88 keys?",
    answers: ["Violin", "Flute", "Piano", "Guitar"],
    correct: 2
  },
  {
    category: "GENERAL",
    question: "What is the boiling point of water at sea level?",
    answers: ["90°C", "100°C", "110°C", "120°C"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "Which is the fastest land animal?",
    answers: ["Lion", "Cheetah", "Leopard", "Gazelle"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "Which country has the largest population?",
    answers: ["United States", "India", "China", "Indonesia"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "Which country has the most time zones?",
    answers: ["Russia", "United States", "France", "Australia"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "What is the smallest country in the world?",
    answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "Which country is shaped like a boot?",
    answers: ["Spain", "Greece", "Italy", "Portugal"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "On which continent is the Sahara Desert?",
    answers: ["Asia", "Africa", "Australia", "South America"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "What is the capital of Canada?",
    answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "What is the currency of the United Kingdom?",
    answers: ["Euro", "Pound sterling", "Dollar", "Franc"],
    correct: 1
  },
  {
    category: "WORLD",
    question: "Which city is known as the Eternal City?",
    answers: ["Athens", "Paris", "Rome", "Istanbul"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "Which sea separates Europe from Africa?",
    answers: ["Black Sea", "Red Sea", "Mediterranean Sea", "Baltic Sea"],
    correct: 2
  },
  {
    category: "WORLD",
    question: "Which country is famous for tulips and windmills?",
    answers: ["Netherlands", "Belgium", "Denmark", "Sweden"],
    correct: 0
  },
  {
    category: "GEOGRAPHY",
    question: "What is the largest island in the world?",
    answers: ["Australia", "Greenland", "Madagascar", "Borneo"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "Which river flows through Egypt?",
    answers: ["Amazon", "Nile", "Danube", "Thames"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "Mount Kilimanjaro is in which country?",
    answers: ["Kenya", "Tanzania", "Uganda", "Ethiopia"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "What is the largest desert in Asia?",
    answers: ["Sahara", "Gobi", "Arabian", "Kalahari"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "Which US state is known as the Sunshine State?",
    answers: ["Texas", "California", "Florida", "Arizona"],
    correct: 2
  },
  {
    category: "GEOGRAPHY",
    question: "Which mountain is the highest above sea level?",
    answers: ["K2", "Kilimanjaro", "Mount Everest", "Mont Blanc"],
    correct: 2
  },
  {
    category: "GEOGRAPHY",
    question: "What is Earth's deepest ocean trench?",
    answers: ["Java Trench", "Mariana Trench", "Puerto Rico Trench", "Tonga Trench"],
    correct: 1
  },
  {
    category: "GEOGRAPHY",
    question: "Which city lies on two continents?",
    answers: ["Cairo", "Istanbul", "Moscow", "Dubai"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "What is the powerhouse of the cell?",
    answers: ["Nucleus", "Mitochondria", "Ribosome", "Vacuole"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "How many bones are in the adult human body?",
    answers: ["206", "208", "210", "212"],
    correct: 0
  },
  {
    category: "SCIENCE",
    question: "What part of the eye controls the amount of light entering?",
    answers: ["Retina", "Lens", "Iris", "Cornea"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "Which blood cells fight infection?",
    answers: ["Red blood cells", "Platelets", "White blood cells", "Plasma"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "What is the SI unit of force?",
    answers: ["Joule", "Pascal", "Newton", "Watt"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "What is the hardest naturally occurring material?",
    answers: ["Steel", "Diamond", "Titanium", "Obsidian"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "What is the center of an atom called?",
    answers: ["Electron", "Nucleus", "Proton", "Molecule"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which vitamin is produced by sunlight on skin?",
    answers: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    correct: 3
  },
  {
    category: "SCIENCE",
    question: "What scale measures earthquake magnitude?",
    answers: ["Beaufort", "Richter", "Celsius", "Decibel"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which layer of Earth is liquid?",
    answers: ["Crust", "Mantle", "Outer core", "Inner core"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "What type of animal is an orca?",
    answers: ["Fish", "Seal", "Dolphin", "Whale shark"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "Which planet rotates on its side?",
    answers: ["Mars", "Saturn", "Uranus", "Neptune"],
    correct: 2
  },
  {
    category: "HISTORY",
    question: "The Magna Carta was signed in which country?",
    answers: ["France", "England", "Spain", "Italy"],
    correct: 1
  },
  {
    category: "HISTORY",
    question: "The Renaissance began in which country?",
    answers: ["Germany", "France", "Italy", "England"],
    correct: 2
  },
  {
    category: "HISTORY",
    question: "Who was the first woman to fly solo across the Atlantic?",
    answers: ["Amelia Earhart", "Valentina Tereshkova", "Sally Ride", "Harriet Quimby"],
    correct: 0
  },
  {
    category: "HISTORY",
    question: "Which ancient civilization built Machu Picchu?",
    answers: ["Aztec", "Maya", "Inca", "Roman"],
    correct: 2
  },
  {
    category: "HISTORY",
    question: "Who painted the ceiling of the Sistine Chapel?",
    answers: ["Raphael", "Michelangelo", "Donatello", "Titian"],
    correct: 1
  },
  {
    category: "HISTORY",
    question: "The Industrial Revolution began in which country?",
    answers: ["United States", "Germany", "Britain", "France"],
    correct: 2
  },
  {
    category: "HISTORY",
    question: "Who was known as the Maid of Orleans?",
    answers: ["Marie Antoinette", "Joan of Arc", "Catherine the Great", "Cleopatra"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "Which Mughal emperor built the Taj Mahal?",
    answers: ["Akbar", "Shah Jahan", "Babur", "Aurangzeb"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "What is India's national animal?",
    answers: ["Lion", "Tiger", "Elephant", "Leopard"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "Who wrote India's national anthem?",
    answers: ["Rabindranath Tagore", "Bankim Chandra", "Sarojini Naidu", "Subramania Bharati"],
    correct: 0
  },
  {
    category: "INDIA",
    question: "Which is the largest state in India by area?",
    answers: ["Maharashtra", "Rajasthan", "Madhya Pradesh", "Uttar Pradesh"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "In which city is the Charminar located?",
    answers: ["Jaipur", "Hyderabad", "Lucknow", "Delhi"],
    correct: 1
  },
  {
    category: "INDIA",
    question: "Who launched the Dandi March?",
    answers: ["Mahatma Gandhi", "B. R. Ambedkar", "Bhagat Singh", "Jawaharlal Nehru"],
    correct: 0
  },
  {
    category: "SPORTS",
    question: "How many players are in a football team on the field?",
    answers: ["9", "10", "11", "12"],
    correct: 2
  },
  {
    category: "SPORTS",
    question: "The Tour de France is associated with which sport?",
    answers: ["Running", "Cycling", "Swimming", "Car racing"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "Which chess piece can only move diagonally?",
    answers: ["Rook", "Bishop", "Knight", "Queen"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "Where were the first modern Olympic Games held?",
    answers: ["London", "Paris", "Athens", "Rome"],
    correct: 2
  },
  {
    category: "SPORTS",
    question: "A perfect score in a ten-pin bowling game is?",
    answers: ["200", "250", "300", "350"],
    correct: 2
  },
  {
    category: "SPORTS",
    question: "In tennis, zero points is called?",
    answers: ["Nil", "Love", "Blank", "Zero"],
    correct: 1
  },
  {
    category: "SPORTS",
    question: "Which country hosts the Wimbledon tennis tournament?",
    answers: ["France", "United States", "Australia", "United Kingdom"],
    correct: 3
  },
  {
    category: "LITERATURE",
    question: "Who wrote Pride and Prejudice?",
    answers: ["Charlotte Bronte", "Jane Austen", "Emily Dickinson", "Virginia Woolf"],
    correct: 1
  },
  {
    category: "LITERATURE",
    question: "Who wrote The Odyssey?",
    answers: ["Homer", "Sophocles", "Plato", "Virgil"],
    correct: 0
  },
  {
    category: "LITERATURE",
    question: "What is the name of Sherlock Holmes's friend and assistant?",
    answers: ["Watson", "Poirot", "Marple", "Holmes Jr."],
    correct: 0
  },
  {
    category: "LITERATURE",
    question: "Who created the character Pinocchio?",
    answers: ["Hans Christian Andersen", "Carlo Collodi", "Lewis Carroll", "A. A. Milne"],
    correct: 1
  },
  {
    category: "TECHNOLOGY",
    question: "Which company developed the Android operating system?",
    answers: ["Apple", "Google", "Microsoft", "Samsung"],
    correct: 1
  },
  {
    category: "TECHNOLOGY",
    question: "What does HTML stand for?",
    answers: ["HyperText Markup Language", "High Text Machine Language", "Home Tool Markup Language", "Hyperlink Text Markup Language"],
    correct: 0
  },
  {
    category: "TECHNOLOGY",
    question: "Who is known as the father of computers?",
    answers: ["Alan Turing", "Charles Babbage", "John von Neumann", "Steve Wozniak"],
    correct: 1
  },
  {
    category: "TECHNOLOGY",
    question: "What does Wi-Fi primarily transmit?",
    answers: ["Water", "Radio signals", "Light", "Electricity"],
    correct: 1
  },
  {
    category: "ARTS",
    question: "Which artist painted The Starry Night?",
    answers: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso", "Paul Cezanne"],
    correct: 1
  },
  {
    category: "ARTS",
    question: "How many strings does a standard violin have?",
    answers: ["Four", "Five", "Six", "Eight"],
    correct: 0
  },
  {
    category: "ARTS",
    question: "Which musical symbol indicates silence?",
    answers: ["Rest", "Clef", "Sharp", "Tempo"],
    correct: 0
  },
  {
    category: "GENERAL",
    question: "How many colors are in a rainbow?",
    answers: ["Five", "Six", "Seven", "Eight"],
    correct: 2
  },
  {
    category: "GENERAL",
    question: "How many hours are in a week?",
    answers: ["168", "160", "144", "180"],
    correct: 0
  },
  {
    category: "GENERAL",
    question: "How many degrees are in a right angle?",
    answers: ["45", "60", "90", "180"],
    correct: 2
  },
  {
    category: "GENERAL",
    question: "What is the sum of the angles in a triangle?",
    answers: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "Which is the largest mammal?",
    answers: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "Which bird is known for mimicking human speech?",
    answers: ["Parrot", "Eagle", "Owl", "Penguin"],
    correct: 0
  },
  {
    category: "GENERAL",
    question: "What is the process by which caterpillars become butterflies called?",
    answers: ["Germination", "Metamorphosis", "Evolution", "Respiration"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "Which animal can live in a frozen state and revive later?",
    answers: ["Polar bear", "Tardigrade", "Arctic fox", "Penguin"],
    correct: 1
  },
  {
    category: "GENERAL",
    question: "What is frozen carbon dioxide commonly called?",
    answers: ["Dry ice", "Snow", "Ice crystal", "Water vapor"],
    correct: 0
  },
  {
    category: "GENERAL",
    question: "Which month has exactly 28 days in a common year?",
    answers: ["January", "February", "April", "Every month"],
    correct: 3
  },
  {
    category: "MATHEMATICS",
    question: "What is 12 multiplied by 12?",
    answers: ["124", "144", "154", "164"],
    correct: 1
  },
  {
    category: "MATHEMATICS",
    question: "What is the square root of 81?",
    answers: ["7", "8", "9", "10"],
    correct: 2
  },
  {
    category: "MATHEMATICS",
    question: "What is 25 percent of 200?",
    answers: ["25", "40", "50", "75"],
    correct: 2
  },
  {
    category: "MATHEMATICS",
    question: "How many degrees are in a straight angle?",
    answers: ["90", "180", "270", "360"],
    correct: 1
  },
  {
    category: "MATHEMATICS",
    question: "What is the value of pi rounded to two decimal places?",
    answers: ["3.12", "3.14", "3.16", "3.18"],
    correct: 1
  },
  {
    category: "MATHEMATICS",
    question: "An even number is divisible by which number?",
    answers: ["2", "3", "5", "7"],
    correct: 0
  },
  {
    category: "MATHEMATICS",
    question: "What is the next prime number after 7?",
    answers: ["8", "9", "10", "11"],
    correct: 3
  },
  {
    category: "MATHEMATICS",
    question: "What is 15 minus 9?",
    answers: ["5", "6", "7", "8"],
    correct: 1
  },
  {
    category: "MATHEMATICS",
    question: "How many centimeters are in one meter?",
    answers: ["10", "100", "1000", "10000"],
    correct: 1
  },
  {
    category: "MATHEMATICS",
    question: "What is the perimeter of a square with side 5 units?",
    answers: ["10", "15", "20", "25"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "What is the basic unit of life?",
    answers: ["Atom", "Cell", "Tissue", "Organ"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which part of a plant conducts photosynthesis?",
    answers: ["Root", "Flower", "Leaf", "Seed"],
    correct: 2
  },
  {
    category: "SCIENCE",
    question: "At what temperature does pure water freeze at sea level?",
    answers: ["0°C", "10°C", "32°C", "100°C"],
    correct: 0
  },
  {
    category: "SCIENCE",
    question: "Which gas is essential for human respiration?",
    answers: ["Nitrogen", "Oxygen", "Carbon dioxide", "Helium"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "What is the speed of light commonly rounded to?",
    answers: ["300,000 km/s", "30,000 km/s", "3,000 km/s", "300 km/s"],
    correct: 0
  },
  {
    category: "SCIENCE",
    question: "What is the smallest unit of matter?",
    answers: ["Cell", "Atom", "Tissue", "Organ"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "Which metal is liquid at room temperature?",
    answers: ["Iron", "Mercury", "Copper", "Silver"],
    correct: 1
  },
  {
    category: "SCIENCE",
    question: "What is the study of earthquakes called?",
    answers: ["Ecology", "Seismology", "Geology", "Meteorology"],
    correct: 1
  },
  {
    category: "SOCIAL STUDIES",
    question: "What is the system of government where people vote for leaders?",
    answers: ["Democracy", "Monarchy", "Dictatorship", "Oligarchy"],
    correct: 0
  },
  {
    category: "SOCIAL STUDIES",
    question: "What is the main document establishing a country's laws?",
    answers: ["Constitution", "Atlas", "Almanac", "Diary"],
    correct: 0
  },
  {
    category: "SOCIAL STUDIES",
    question: "Who represents citizens in a legislature?",
    answers: ["Elected representatives", "Celebrities", "Farmers", "Foreigners"],
    correct: 0
  },
  {
    category: "SOCIAL STUDIES",
    question: "What are goods and services traded across countries called?",
    answers: ["Migration", "International trade", "Urbanization", "Education"],
    correct: 1
  },
  {
    category: "SOCIAL STUDIES",
    question: "Which branch of government makes laws?",
    answers: ["Legislative", "Executive", "Judicial", "Military"],
    correct: 0
  },
  {
    category: "SOCIAL STUDIES",
    question: "Which branch of government interprets laws?",
    answers: ["Legislative", "Executive", "Judicial", "Administrative"],
    correct: 2
  },
  {
    category: "SOCIAL STUDIES",
    question: "What does citizenship identify?",
    answers: ["A legal member of a country", "A company's owner", "A school student", "A tourist"],
    correct: 0
  },
  {
    category: "ECONOMICS",
    question: "What is the study of production, distribution, and consumption called?",
    answers: ["Economics", "Astronomy", "Geography", "Psychology"],
    correct: 0
  },
  {
    category: "ECONOMICS",
    question: "What is a market with many buyers and sellers called?",
    answers: ["Monopoly", "Competition", "Barter", "Taxation"],
    correct: 1
  },
  {
    category: "ECONOMICS",
    question: "Which term describes a general increase in prices?",
    answers: ["Deflation", "Inflation", "Depreciation", "Donation"],
    correct: 1
  },
  {
    category: "ECONOMICS",
    question: "Direct exchange of goods without money is called?",
    answers: ["Budget", "Barter", "Credit", "Import"],
    correct: 1
  },
  {
    category: "ECONOMICS",
    question: "What is GDP an indicator of?",
    answers: ["Country's total economic output", "Population growth", "School attendance", "Internet speed"],
    correct: 0
  },
  {
    category: "ECONOMICS",
    question: "What is government income mainly collected through?",
    answers: ["Taxes", "Trophies", "Tides", "Tournaments"],
    correct: 0
  },
  {
    category: "ECONOMICS",
    question: "Which organization in India conducts monetary policy?",
    answers: ["Reserve Bank of India", "NITI Aayog", "ISRO", "Election Commission"],
    correct: 0
  },
  {
    category: "ECONOMICS",
    question: "A fall in the value of a currency is called?",
    answers: ["Depreciation", "Pollination", "Evaporation", "Acceleration"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "What does RAM stand for?",
    answers: ["Random Access Memory", "Read Always Mode", "Rapid Application Manager", "Remote Active Module"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "Which of these is an operating system?",
    answers: ["Python", "Linux", "HTML", "Wi-Fi"],
    correct: 1
  },
  {
    category: "COMPUTER",
    question: "What is used to store data permanently?",
    answers: ["CPU", "RAM", "Hard disk", "Cache"],
    correct: 2
  },
  {
    category: "COMPUTER",
    question: "Which device connects multiple computers in a network?",
    answers: ["Router", "Printer", "Monitor", "Speaker"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "What does URL stand for?",
    answers: ["Universal Record Link", "Uniform Resource Locator", "User Remote Login", "Unified Router Language"],
    correct: 1
  },
  {
    category: "COMPUTER",
    question: "Which key copies selected content?",
    answers: ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + Z"],
    correct: 1
  },
  {
    category: "COMPUTER",
    question: "Which language is primarily used to style web pages?",
    answers: ["CSS", "SQL", "C++", "Python"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "What is a collection of related data called?",
    answers: ["Database", "Browser", "Keyboard", "Firewall"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "Which of these is antivirus software?",
    answers: ["Windows Defender", "Microsoft Excel", "Google Chrome", "Notepad"],
    correct: 0
  },
  {
    category: "COMPUTER",
    question: "What is the main software used to browse the internet?",
    answers: ["Web browser", "Compiler", "Spreadsheet", "Media player"],
    correct: 0
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;
let answeredCount = 0;
let questionPool = [];

const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const currentQuestion = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");
const category = document.getElementById("category");
const progressBar = document.getElementById("progressBar");
const questionText = document.getElementById("questionText");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("nextButton");
const headerScore = document.getElementById("headerScore");

totalQuestions.textContent = "Unique GK";

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function getNextQuestion() {
  if (questionPool.length === 0) return null;
  return questionPool.shift();
}

let activeQuestion = null;

function renderQuestion() {
  if (!activeQuestion) {
    showResults();
    return;
  }
  const item = activeQuestion;
  answered = false;
  currentQuestion.textContent = currentIndex + 1;
  category.textContent = item.category;
  questionText.textContent = item.question;
  progressBar.style.width = `${10 + ((currentIndex % 9) * 10)}%`;
  nextButton.disabled = true;
  nextButton.querySelector("span").textContent = "Next question";
  answersElement.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.innerHTML = `
      <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
      <span class="answer-text">${answer}</span>
    `;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersElement.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;
  const item = activeQuestion;
  const buttons = [...answersElement.querySelectorAll(".answer")];

  buttons.forEach((button, buttonIndex) => {
    button.disabled = true;
    if (buttonIndex === item.correct) button.classList.add("correct");
  });

  if (index === item.correct) {
    score++;
    selectedButton.classList.add("selected");
    headerScore.textContent = score;
  } else {
    selectedButton.classList.add("wrong");
  }
  answeredCount++;
  nextButton.disabled = false;
}

function showResults() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;
  document.getElementById("finalScore").textContent = score;
  document.getElementById("finalTotal").textContent = `out of ${answeredCount}`;

  let title = "Keep exploring!";
  let message = "Every great explorer starts with curiosity.";
  const percentage = answeredCount ? (score / answeredCount) * 100 : 0;
  if (percentage >= 90) {
    title = "Outstanding work!";
    message = "You answered almost every question like a true general knowledge expert.";
  } else if (percentage >= 70) {
    title = "Great result!";
    message = "You have a strong command of general knowledge.";
  } else if (percentage >= 50) {
    title = "Good effort!";
    message = "You are well on your way to becoming a GK expert.";
  }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  currentIndex++;
  activeQuestion = getNextQuestion();
  renderQuestion();
});

document.getElementById("quitButton").addEventListener("click", showResults);

document.getElementById("restartButton").addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  answeredCount = 0;
  questionPool = shuffle(questions);
  activeQuestion = getNextQuestion();
  headerScore.textContent = "0";
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
});

questionPool = shuffle(questions);
activeQuestion = getNextQuestion();
renderQuestion();
