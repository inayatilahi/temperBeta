import type { ClassCode, StreamCode, SyllabusChapter } from "@/lib/types";

export interface CatalogChapter {
  id: string;
  chapterNo: number;
  title: string;
}

export interface CatalogSubject {
  code: string;
  name: string;
  accentColor: string;
  chapters: CatalogChapter[];
}

export interface CatalogTrack {
  classCode: ClassCode;
  stream: StreamCode;
  label: string;
  subjects: CatalogSubject[];
}

export const CBSE_CATALOG: CatalogTrack[] = [
  {
    "classCode": "9",
    "stream": "general",
    "label": "Class 9 · Delhi DoE & CBSE",
    "subjects": [
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "9-general-041-01",
            "chapterNo": 1,
            "title": "Number System"
          },
          {
            "id": "9-general-041-02",
            "chapterNo": 2,
            "title": "Introduction to Linear Polynomials"
          },
          {
            "id": "9-general-041-03",
            "chapterNo": 3,
            "title": "Exploring Algebraic Identities"
          },
          {
            "id": "9-general-041-04",
            "chapterNo": 4,
            "title": "Sequences and Progressions"
          },
          {
            "id": "9-general-041-05",
            "chapterNo": 5,
            "title": "Linear Equations in Two Variables"
          },
          {
            "id": "9-general-041-06",
            "chapterNo": 6,
            "title": "Coordinate Geometry"
          },
          {
            "id": "9-general-041-07",
            "chapterNo": 7,
            "title": "Introduction to Euclid’s Geometry: Axioms and Postulates"
          },
          {
            "id": "9-general-041-08",
            "chapterNo": 8,
            "title": "Lines and Angles"
          },
          {
            "id": "9-general-041-09",
            "chapterNo": 9,
            "title": "Triangles – Congruence Theorems"
          },
          {
            "id": "9-general-041-10",
            "chapterNo": 10,
            "title": "4-gons (Quadrilaterals)"
          },
          {
            "id": "9-general-041-11",
            "chapterNo": 11,
            "title": "Circles"
          },
          {
            "id": "9-general-041-12",
            "chapterNo": 12,
            "title": "Area and Perimeter"
          },
          {
            "id": "9-general-041-13",
            "chapterNo": 13,
            "title": "Surface Area and Volume"
          },
          {
            "id": "9-general-041-14",
            "chapterNo": 14,
            "title": "Statistics"
          },
          {
            "id": "9-general-041-15",
            "chapterNo": 15,
            "title": "Introduction to Probability"
          }
        ]
      },
      {
        "code": "086",
        "name": "Science",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "9-general-086-01",
            "chapterNo": 1,
            "title": "Cell: The Building Block of Life"
          },
          {
            "id": "9-general-086-02",
            "chapterNo": 2,
            "title": "Tissues in Action"
          },
          {
            "id": "9-general-086-03",
            "chapterNo": 3,
            "title": "Describing Motion Around Us"
          },
          {
            "id": "9-general-086-04",
            "chapterNo": 4,
            "title": "Exploring Mixtures and their Separation"
          },
          {
            "id": "9-general-086-05",
            "chapterNo": 5,
            "title": "How Forces Affect Motion"
          },
          {
            "id": "9-general-086-06",
            "chapterNo": 6,
            "title": "Work, Energy and Simple Machines"
          },
          {
            "id": "9-general-086-07",
            "chapterNo": 7,
            "title": "Journey Inside the Atom"
          },
          {
            "id": "9-general-086-08",
            "chapterNo": 8,
            "title": "Atomic Foundations of Matter"
          },
          {
            "id": "9-general-086-09",
            "chapterNo": 9,
            "title": "Sound Waves: Characteristics and Applications"
          },
          {
            "id": "9-general-086-10",
            "chapterNo": 10,
            "title": "Reproduction: How Life Continues"
          },
          {
            "id": "9-general-086-11",
            "chapterNo": 11,
            "title": "Patterns in Life: Diversity and Classification"
          },
          {
            "id": "9-general-086-12",
            "chapterNo": 12,
            "title": "Earth as a System: Energy, Matter and Life"
          }
        ]
      },
      {
        "code": "087",
        "name": "Social Science",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "9-general-087-01",
            "chapterNo": 1,
            "title": "Part I: Understanding Social Science"
          },
          {
            "id": "9-general-087-02",
            "chapterNo": 2,
            "title": "Part I: Shaping of the Earth’s Surface"
          },
          {
            "id": "9-general-087-03",
            "chapterNo": 3,
            "title": "Part I: Atmosphere and Climate"
          },
          {
            "id": "9-general-087-04",
            "chapterNo": 4,
            "title": "Part I: Early Humans and Beginning of Civilisation"
          },
          {
            "id": "9-general-087-05",
            "chapterNo": 5,
            "title": "Part I: State and Society (up to 1000 CE)"
          },
          {
            "id": "9-general-087-06",
            "chapterNo": 6,
            "title": "Part I: Democracy"
          },
          {
            "id": "9-general-087-07",
            "chapterNo": 7,
            "title": "Part I: Elections"
          },
          {
            "id": "9-general-087-08",
            "chapterNo": 8,
            "title": "Part I: Building Blocks in Economics"
          },
          {
            "id": "9-general-087-09",
            "chapterNo": 9,
            "title": "Part I: The Price Puzzle: What Drives the Market"
          },
          {
            "id": "9-general-087-10",
            "chapterNo": 10,
            "title": "Part II: Oceans and Life"
          },
          {
            "id": "9-general-087-11",
            "chapterNo": 11,
            "title": "Part II: Life on Earth"
          },
          {
            "id": "9-general-087-12",
            "chapterNo": 12,
            "title": "Part II: Resistance and Resilience (1000–1700 CE)"
          },
          {
            "id": "9-general-087-13",
            "chapterNo": 13,
            "title": "Part II: India and the World-I (1900 BCE–1200 CE)"
          },
          {
            "id": "9-general-087-14",
            "chapterNo": 14,
            "title": "Part II: Authority (Roots, Constitutional Justice & Security)"
          },
          {
            "id": "9-general-087-15",
            "chapterNo": 15,
            "title": "Part II: From Ideas to Startups"
          }
        ]
      },
      {
        "code": "184",
        "name": "English",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "9-general-184-01",
            "chapterNo": 1,
            "title": "Reading Skills (Descriptive, Discursive & Case-Based)"
          },
          {
            "id": "9-general-184-02",
            "chapterNo": 2,
            "title": "Writing Skills and Grammar"
          },
          {
            "id": "9-general-184-03",
            "chapterNo": 3,
            "title": "Kaveri, Prose 1: How I Taught My Grandmother to Read"
          },
          {
            "id": "9-general-184-04",
            "chapterNo": 4,
            "title": "Kaveri, Prose 2: The Pot Maker"
          },
          {
            "id": "9-general-184-05",
            "chapterNo": 5,
            "title": "Kaveri, Prose 3: Winds of Change"
          },
          {
            "id": "9-general-184-06",
            "chapterNo": 6,
            "title": "Kaveri, Prose 4: Vitamin-M"
          },
          {
            "id": "9-general-184-07",
            "chapterNo": 7,
            "title": "Kaveri, Prose 5: The World of Limitless Possibilities"
          },
          {
            "id": "9-general-184-08",
            "chapterNo": 8,
            "title": "Kaveri, Prose 6: Twin Melodies"
          },
          {
            "id": "9-general-184-09",
            "chapterNo": 9,
            "title": "Kaveri, Prose 7: Carrier of Words"
          },
          {
            "id": "9-general-184-10",
            "chapterNo": 10,
            "title": "Kaveri, Prose 8: Follow That Dream"
          },
          {
            "id": "9-general-184-11",
            "chapterNo": 11,
            "title": "Kaveri, Poem 1: Bharat Our Land"
          },
          {
            "id": "9-general-184-12",
            "chapterNo": 12,
            "title": "Kaveri, Poem 2: Gifts of Grace: Honouring Our Vocations"
          },
          {
            "id": "9-general-184-13",
            "chapterNo": 13,
            "title": "Kaveri, Poem 3: Canvas of Soil"
          },
          {
            "id": "9-general-184-14",
            "chapterNo": 14,
            "title": "Kaveri, Poem 4: I Cannot Remember My Mother"
          },
          {
            "id": "9-general-184-15",
            "chapterNo": 15,
            "title": "Kaveri, Poem 5: Nine Gold Medals"
          },
          {
            "id": "9-general-184-16",
            "chapterNo": 16,
            "title": "Kaveri, Poem 6: A Friend Found in Music"
          },
          {
            "id": "9-general-184-17",
            "chapterNo": 17,
            "title": "Kaveri, Poem 7: Words"
          },
          {
            "id": "9-general-184-18",
            "chapterNo": 18,
            "title": "Kaveri, Poem 8: Believe in Yourself"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "9-general-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध (गद्यांश एवं काव्यांश)"
          },
          {
            "id": "9-general-002-02",
            "chapterNo": 2,
            "title": "व्यावहारिक व्याकरण एवं रचनात्मक लेखन"
          },
          {
            "id": "9-general-002-03",
            "chapterNo": 3,
            "title": "गंगा, गद्य 1: दो बैलों की कथा (प्रेमचंद)"
          },
          {
            "id": "9-general-002-04",
            "chapterNo": 4,
            "title": "गंगा, गद्य 2: क्या लिखूँ? (पदुमलाल पुन्नालाल बख्शी)"
          },
          {
            "id": "9-general-002-05",
            "chapterNo": 5,
            "title": "गंगा, गद्य 3: संवादहीन (शेखर जोशी)"
          },
          {
            "id": "9-general-002-06",
            "chapterNo": 6,
            "title": "गंगा, गद्य 4: ऐसी भी बातें होती हैं (यतींद्र मिश्र)"
          },
          {
            "id": "9-general-002-07",
            "chapterNo": 7,
            "title": "गंगा, गद्य 5: आखिरी चट्टान तक (मोहन राकेश)"
          },
          {
            "id": "9-general-002-08",
            "chapterNo": 8,
            "title": "गंगा, गद्य 6: रीढ़ की हड्डी (जगदीशचंद्र माथुर)"
          },
          {
            "id": "9-general-002-09",
            "chapterNo": 9,
            "title": "गंगा, गद्य 7: मैं और मेरा देश (कन्हैयालाल मिश्र 'प्रभाकर')"
          },
          {
            "id": "9-general-002-10",
            "chapterNo": 10,
            "title": "गंगा, काव्य 1: पद (रैदास)"
          },
          {
            "id": "9-general-002-11",
            "chapterNo": 11,
            "title": "गंगा, काव्य 2: राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)"
          },
          {
            "id": "9-general-002-12",
            "chapterNo": 12,
            "title": "गंगा, काव्य 3: भारति, जय, विजयकरे! (सूर्यकांत त्रिपाठी 'निराला')"
          },
          {
            "id": "9-general-002-13",
            "chapterNo": 13,
            "title": "गंगा, काव्य 4: झाँसी की रानी (सुभद्रा कुमारी चौहान)"
          },
          {
            "id": "9-general-002-14",
            "chapterNo": 14,
            "title": "गंगा, काव्य 5: घर की याद (भवानी प्रसाद मिश्र)"
          }
        ]
      }
    ]
  },
  {
    "classCode": "10",
    "stream": "general",
    "label": "Class 10 · Delhi DoE & CBSE",
    "subjects": [
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "10-general-041-01",
            "chapterNo": 1,
            "title": "Real Numbers"
          },
          {
            "id": "10-general-041-02",
            "chapterNo": 2,
            "title": "Polynomials"
          },
          {
            "id": "10-general-041-03",
            "chapterNo": 3,
            "title": "Pair of Linear Equations in Two Variables"
          },
          {
            "id": "10-general-041-04",
            "chapterNo": 4,
            "title": "Quadratic Equations"
          },
          {
            "id": "10-general-041-05",
            "chapterNo": 5,
            "title": "Arithmetic Progressions"
          },
          {
            "id": "10-general-041-06",
            "chapterNo": 6,
            "title": "Triangles"
          },
          {
            "id": "10-general-041-07",
            "chapterNo": 7,
            "title": "Coordinate Geometry"
          },
          {
            "id": "10-general-041-08",
            "chapterNo": 8,
            "title": "Introduction to Trigonometry"
          },
          {
            "id": "10-general-041-09",
            "chapterNo": 9,
            "title": "Some Applications of Trigonometry (Heights and Distances)"
          },
          {
            "id": "10-general-041-10",
            "chapterNo": 10,
            "title": "Circles"
          },
          {
            "id": "10-general-041-11",
            "chapterNo": 11,
            "title": "Areas Related to Circles"
          },
          {
            "id": "10-general-041-12",
            "chapterNo": 12,
            "title": "Surface Areas and Volumes"
          },
          {
            "id": "10-general-041-13",
            "chapterNo": 13,
            "title": "Statistics"
          },
          {
            "id": "10-general-041-14",
            "chapterNo": 14,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "086",
        "name": "Science",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "10-general-086-01",
            "chapterNo": 1,
            "title": "Chemical Reactions and Equations"
          },
          {
            "id": "10-general-086-02",
            "chapterNo": 2,
            "title": "Acids, Bases and Salts"
          },
          {
            "id": "10-general-086-03",
            "chapterNo": 3,
            "title": "Metals and Non-Metals"
          },
          {
            "id": "10-general-086-04",
            "chapterNo": 4,
            "title": "Carbon and its Compounds"
          },
          {
            "id": "10-general-086-05",
            "chapterNo": 5,
            "title": "Life Processes"
          },
          {
            "id": "10-general-086-06",
            "chapterNo": 6,
            "title": "Control and Coordination"
          },
          {
            "id": "10-general-086-07",
            "chapterNo": 7,
            "title": "How do Organisms Reproduce?"
          },
          {
            "id": "10-general-086-08",
            "chapterNo": 8,
            "title": "Heredity"
          },
          {
            "id": "10-general-086-09",
            "chapterNo": 9,
            "title": "Light: Reflection and Refraction"
          },
          {
            "id": "10-general-086-10",
            "chapterNo": 10,
            "title": "The Human Eye and the Colourful World"
          },
          {
            "id": "10-general-086-11",
            "chapterNo": 11,
            "title": "Electricity"
          },
          {
            "id": "10-general-086-12",
            "chapterNo": 12,
            "title": "Magnetic Effects of Electric Current"
          },
          {
            "id": "10-general-086-13",
            "chapterNo": 13,
            "title": "Our Environment"
          }
        ]
      },
      {
        "code": "087",
        "name": "Social Science",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "10-general-087-01",
            "chapterNo": 1,
            "title": "History: The Rise of Nationalism in Europe"
          },
          {
            "id": "10-general-087-02",
            "chapterNo": 2,
            "title": "History: Nationalism in India"
          },
          {
            "id": "10-general-087-03",
            "chapterNo": 3,
            "title": "History: The Making of a Global World (Pre-Modern World)"
          },
          {
            "id": "10-general-087-04",
            "chapterNo": 4,
            "title": "History: The Age of Industrialisation (Periodic Assessment Only)"
          },
          {
            "id": "10-general-087-05",
            "chapterNo": 5,
            "title": "History: Print Culture and the Modern World"
          },
          {
            "id": "10-general-087-06",
            "chapterNo": 6,
            "title": "Geography: Resources and Development"
          },
          {
            "id": "10-general-087-07",
            "chapterNo": 7,
            "title": "Geography: Forest and Wildlife Resources"
          },
          {
            "id": "10-general-087-08",
            "chapterNo": 8,
            "title": "Geography: Water Resources"
          },
          {
            "id": "10-general-087-09",
            "chapterNo": 9,
            "title": "Geography: Agriculture"
          },
          {
            "id": "10-general-087-10",
            "chapterNo": 10,
            "title": "Geography: Minerals and Energy Resources"
          },
          {
            "id": "10-general-087-11",
            "chapterNo": 11,
            "title": "Geography: Manufacturing Industries"
          },
          {
            "id": "10-general-087-12",
            "chapterNo": 12,
            "title": "Geography: Lifelines of National Economy (Map Work Only)"
          },
          {
            "id": "10-general-087-13",
            "chapterNo": 13,
            "title": "Political Science: Power-sharing"
          },
          {
            "id": "10-general-087-14",
            "chapterNo": 14,
            "title": "Political Science: Federalism"
          },
          {
            "id": "10-general-087-15",
            "chapterNo": 15,
            "title": "Political Science: Gender, Religion and Caste"
          },
          {
            "id": "10-general-087-16",
            "chapterNo": 16,
            "title": "Political Science: Political Parties"
          },
          {
            "id": "10-general-087-17",
            "chapterNo": 17,
            "title": "Political Science: Outcomes of Democracy"
          },
          {
            "id": "10-general-087-18",
            "chapterNo": 18,
            "title": "Economics: Development"
          },
          {
            "id": "10-general-087-19",
            "chapterNo": 19,
            "title": "Economics: Sectors of the Indian Economy"
          },
          {
            "id": "10-general-087-20",
            "chapterNo": 20,
            "title": "Economics: Money and Credit"
          },
          {
            "id": "10-general-087-21",
            "chapterNo": 21,
            "title": "Economics: Globalisation and the Indian Economy"
          },
          {
            "id": "10-general-087-22",
            "chapterNo": 22,
            "title": "Economics: Consumer Rights (Project Work)"
          }
        ]
      },
      {
        "code": "184",
        "name": "English Language and Literature",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "10-general-184-01",
            "chapterNo": 1,
            "title": "Reading Skills (Discursive & Case-Based)"
          },
          {
            "id": "10-general-184-02",
            "chapterNo": 2,
            "title": "Writing Skills (Formal Letter & Analytical Paragraph)"
          },
          {
            "id": "10-general-184-03",
            "chapterNo": 3,
            "title": "Grammar (Tenses, Modals, Determiners & Reported Speech)"
          },
          {
            "id": "10-general-184-04",
            "chapterNo": 4,
            "title": "First Flight, Ch 1: A Letter to God"
          },
          {
            "id": "10-general-184-05",
            "chapterNo": 5,
            "title": "First Flight, Ch 2: Nelson Mandela: Long Walk to Freedom"
          },
          {
            "id": "10-general-184-06",
            "chapterNo": 6,
            "title": "First Flight, Ch 3: Two Stories about Flying"
          },
          {
            "id": "10-general-184-07",
            "chapterNo": 7,
            "title": "First Flight, Ch 4: From the Diary of Anne Frank"
          },
          {
            "id": "10-general-184-08",
            "chapterNo": 8,
            "title": "First Flight, Ch 5: Glimpses of India"
          },
          {
            "id": "10-general-184-09",
            "chapterNo": 9,
            "title": "First Flight, Ch 6: Mijbil the Otter"
          },
          {
            "id": "10-general-184-10",
            "chapterNo": 10,
            "title": "First Flight, Ch 7: Madam Rides the Bus"
          },
          {
            "id": "10-general-184-11",
            "chapterNo": 11,
            "title": "First Flight, Ch 8: The Sermon at Benares"
          },
          {
            "id": "10-general-184-12",
            "chapterNo": 12,
            "title": "First Flight, Ch 9: The Proposal (Play)"
          },
          {
            "id": "10-general-184-13",
            "chapterNo": 13,
            "title": "First Flight, Poem 1: Dust of Snow"
          },
          {
            "id": "10-general-184-14",
            "chapterNo": 14,
            "title": "First Flight, Poem 2: Fire and Ice"
          },
          {
            "id": "10-general-184-15",
            "chapterNo": 15,
            "title": "First Flight, Poem 3: A Tiger in the Zoo"
          },
          {
            "id": "10-general-184-16",
            "chapterNo": 16,
            "title": "First Flight, Poem 4: How to Tell Wild Animals"
          },
          {
            "id": "10-general-184-17",
            "chapterNo": 17,
            "title": "First Flight, Poem 5: The Ball Poem"
          },
          {
            "id": "10-general-184-18",
            "chapterNo": 18,
            "title": "First Flight, Poem 6: Amanda!"
          },
          {
            "id": "10-general-184-19",
            "chapterNo": 19,
            "title": "First Flight, Poem 7: The Trees"
          },
          {
            "id": "10-general-184-20",
            "chapterNo": 20,
            "title": "First Flight, Poem 8: Fog"
          },
          {
            "id": "10-general-184-21",
            "chapterNo": 21,
            "title": "First Flight, Poem 9: The Tale of Custard the Dragon"
          },
          {
            "id": "10-general-184-22",
            "chapterNo": 22,
            "title": "First Flight, Poem 10: For Anne Gregory"
          },
          {
            "id": "10-general-184-23",
            "chapterNo": 23,
            "title": "Footprints Without Feet, Ch 1: A Triumph of Surgery"
          },
          {
            "id": "10-general-184-24",
            "chapterNo": 24,
            "title": "Footprints Without Feet, Ch 2: The Thief’s Story"
          },
          {
            "id": "10-general-184-25",
            "chapterNo": 25,
            "title": "Footprints Without Feet, Ch 3: The Midnight Visitor"
          },
          {
            "id": "10-general-184-26",
            "chapterNo": 26,
            "title": "Footprints Without Feet, Ch 4: A Question of Trust"
          },
          {
            "id": "10-general-184-27",
            "chapterNo": 27,
            "title": "Footprints Without Feet, Ch 5: Footprints Without Feet"
          },
          {
            "id": "10-general-184-28",
            "chapterNo": 28,
            "title": "Footprints Without Feet, Ch 6: The Making of a Scientist"
          },
          {
            "id": "10-general-184-29",
            "chapterNo": 29,
            "title": "Footprints Without Feet, Ch 7: The Necklace"
          },
          {
            "id": "10-general-184-30",
            "chapterNo": 30,
            "title": "Footprints Without Feet, Ch 8: Bholi"
          },
          {
            "id": "10-general-184-31",
            "chapterNo": 31,
            "title": "Footprints Without Feet, Ch 9: The Book That Saved the Earth"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi Course A",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "10-general-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध (गद्यांश एवं काव्यांश)"
          },
          {
            "id": "10-general-002-02",
            "chapterNo": 2,
            "title": "व्यावहारिक व्याकरण एवं रचनात्मक लेखन"
          },
          {
            "id": "10-general-002-03",
            "chapterNo": 3,
            "title": "क्षितिज भाग-2, काव्य 1: पद (सूरदास)"
          },
          {
            "id": "10-general-002-04",
            "chapterNo": 4,
            "title": "क्षितिज भाग-2, काव्य 2: राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)"
          },
          {
            "id": "10-general-002-05",
            "chapterNo": 5,
            "title": "क्षितिज भाग-2, काव्य 3: आत्मकथ्य (जयशंकर प्रसाद)"
          },
          {
            "id": "10-general-002-06",
            "chapterNo": 6,
            "title": "क्षितिज भाग-2, काव्य 4: उत्साह, अट नहीं रही है (निराला)"
          },
          {
            "id": "10-general-002-07",
            "chapterNo": 7,
            "title": "क्षितिज भाग-2, काव्य 5: यह दंतुरित मुसकान, फसल (नागार्जुन)"
          },
          {
            "id": "10-general-002-08",
            "chapterNo": 8,
            "title": "क्षितिज भाग-2, काव्य 6: संगतकार (मंगलेश डबराल)"
          },
          {
            "id": "10-general-002-09",
            "chapterNo": 9,
            "title": "क्षितिज भाग-2, गद्य 1: नेताजी का चश्मा (स्वयं प्रकाश)"
          },
          {
            "id": "10-general-002-10",
            "chapterNo": 10,
            "title": "क्षितिज भाग-2, गद्य 2: बालगोबिन भगत (रामवृक्ष बेनीपुरी)"
          },
          {
            "id": "10-general-002-11",
            "chapterNo": 11,
            "title": "क्षितिज भाग-2, गद्य 3: लखनवी अंदाज़ (यशपाल)"
          },
          {
            "id": "10-general-002-12",
            "chapterNo": 12,
            "title": "क्षितिज भाग-2, गद्य 4: एक कहानी यह भी (मन्नू भंडारी)"
          },
          {
            "id": "10-general-002-13",
            "chapterNo": 13,
            "title": "क्षितिज भाग-2, गद्य 5: नौबतखाने में इबादत (यतीन्द्र मिश्र)"
          },
          {
            "id": "10-general-002-14",
            "chapterNo": 14,
            "title": "क्षितिज भाग-2, गद्य 6: संस्कृति (भदंत आनंद कौसल्यायन)"
          },
          {
            "id": "10-general-002-15",
            "chapterNo": 15,
            "title": "कृतिका भाग-2, पाठ 1: माता का अँचल (शिवपूजन सहाय)"
          },
          {
            "id": "10-general-002-16",
            "chapterNo": 16,
            "title": "कृतिका भाग-2, पाठ 2: साना-साना हाथ जोड़ि (मधु कांकरिया)"
          },
          {
            "id": "10-general-002-17",
            "chapterNo": 17,
            "title": "कृतिका भाग-2, पाठ 3: मैं क्यों लिखता हूँ? (अज्ञेय)"
          }
        ]
      }
    ]
  },
  {
    "classCode": "11",
    "stream": "science",
    "label": "Class 11 · Science",
    "subjects": [
      {
        "code": "042",
        "name": "Physics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-science-042-01",
            "chapterNo": 1,
            "title": "Units and Measurements"
          },
          {
            "id": "11-science-042-02",
            "chapterNo": 2,
            "title": "Motion in a Straight Line"
          },
          {
            "id": "11-science-042-03",
            "chapterNo": 3,
            "title": "Motion in a Plane"
          },
          {
            "id": "11-science-042-04",
            "chapterNo": 4,
            "title": "Laws of Motion"
          },
          {
            "id": "11-science-042-05",
            "chapterNo": 5,
            "title": "Work, Energy and Power"
          },
          {
            "id": "11-science-042-06",
            "chapterNo": 6,
            "title": "System of Particles and Rotational Motion"
          },
          {
            "id": "11-science-042-07",
            "chapterNo": 7,
            "title": "Gravitation"
          },
          {
            "id": "11-science-042-08",
            "chapterNo": 8,
            "title": "Mechanical Properties of Solids"
          },
          {
            "id": "11-science-042-09",
            "chapterNo": 9,
            "title": "Mechanical Properties of Fluids"
          },
          {
            "id": "11-science-042-10",
            "chapterNo": 10,
            "title": "Thermal Properties of Matter"
          },
          {
            "id": "11-science-042-11",
            "chapterNo": 11,
            "title": "Thermodynamics"
          },
          {
            "id": "11-science-042-12",
            "chapterNo": 12,
            "title": "Kinetic Theory"
          },
          {
            "id": "11-science-042-13",
            "chapterNo": 13,
            "title": "Oscillations"
          },
          {
            "id": "11-science-042-14",
            "chapterNo": 14,
            "title": "Waves"
          }
        ]
      },
      {
        "code": "043",
        "name": "Chemistry",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "11-science-043-01",
            "chapterNo": 1,
            "title": "Some Basic Concepts of Chemistry"
          },
          {
            "id": "11-science-043-02",
            "chapterNo": 2,
            "title": "Structure of Atom"
          },
          {
            "id": "11-science-043-03",
            "chapterNo": 3,
            "title": "Classification of Elements and Periodicity in Properties"
          },
          {
            "id": "11-science-043-04",
            "chapterNo": 4,
            "title": "Chemical Bonding and Molecular Structure"
          },
          {
            "id": "11-science-043-05",
            "chapterNo": 5,
            "title": "Thermodynamics"
          },
          {
            "id": "11-science-043-06",
            "chapterNo": 6,
            "title": "Equilibrium"
          },
          {
            "id": "11-science-043-07",
            "chapterNo": 7,
            "title": "Redox Reactions"
          },
          {
            "id": "11-science-043-08",
            "chapterNo": 8,
            "title": "Organic Chemistry: Some Basic Principles and Techniques"
          },
          {
            "id": "11-science-043-09",
            "chapterNo": 9,
            "title": "Hydrocarbons"
          }
        ]
      },
      {
        "code": "044",
        "name": "Biology",
        "accentColor": "#8ca472",
        "chapters": [
          {
            "id": "11-science-044-01",
            "chapterNo": 1,
            "title": "The Living World"
          },
          {
            "id": "11-science-044-02",
            "chapterNo": 2,
            "title": "Biological Classification"
          },
          {
            "id": "11-science-044-03",
            "chapterNo": 3,
            "title": "Plant Kingdom"
          },
          {
            "id": "11-science-044-04",
            "chapterNo": 4,
            "title": "Animal Kingdom"
          },
          {
            "id": "11-science-044-05",
            "chapterNo": 5,
            "title": "Morphology of Flowering Plants"
          },
          {
            "id": "11-science-044-06",
            "chapterNo": 6,
            "title": "Anatomy of Flowering Plants"
          },
          {
            "id": "11-science-044-07",
            "chapterNo": 7,
            "title": "Structural Organisation in Animals (Frog)"
          },
          {
            "id": "11-science-044-08",
            "chapterNo": 8,
            "title": "Cell: The Unit of Life"
          },
          {
            "id": "11-science-044-09",
            "chapterNo": 9,
            "title": "Biomolecules"
          },
          {
            "id": "11-science-044-10",
            "chapterNo": 10,
            "title": "Cell Cycle and Cell Division"
          },
          {
            "id": "11-science-044-11",
            "chapterNo": 11,
            "title": "Photosynthesis in Higher Plants"
          },
          {
            "id": "11-science-044-12",
            "chapterNo": 12,
            "title": "Respiration in Plants"
          },
          {
            "id": "11-science-044-13",
            "chapterNo": 13,
            "title": "Plant Growth and Development"
          },
          {
            "id": "11-science-044-14",
            "chapterNo": 14,
            "title": "Breathing and Exchange of Gases"
          },
          {
            "id": "11-science-044-15",
            "chapterNo": 15,
            "title": "Body Fluids and Circulation"
          },
          {
            "id": "11-science-044-16",
            "chapterNo": 16,
            "title": "Excretory Products and their Elimination"
          },
          {
            "id": "11-science-044-17",
            "chapterNo": 17,
            "title": "Locomotion and Movement"
          },
          {
            "id": "11-science-044-18",
            "chapterNo": 18,
            "title": "Neural Control and Coordination"
          },
          {
            "id": "11-science-044-19",
            "chapterNo": 19,
            "title": "Chemical Coordination and Integration"
          }
        ]
      },
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "11-science-041-01",
            "chapterNo": 1,
            "title": "Sets"
          },
          {
            "id": "11-science-041-02",
            "chapterNo": 2,
            "title": "Relations and Functions"
          },
          {
            "id": "11-science-041-03",
            "chapterNo": 3,
            "title": "Trigonometric Functions"
          },
          {
            "id": "11-science-041-04",
            "chapterNo": 4,
            "title": "Complex Numbers and Quadratic Equations"
          },
          {
            "id": "11-science-041-05",
            "chapterNo": 5,
            "title": "Linear Inequalities"
          },
          {
            "id": "11-science-041-06",
            "chapterNo": 6,
            "title": "Permutations and Combinations"
          },
          {
            "id": "11-science-041-07",
            "chapterNo": 7,
            "title": "Binomial Theorem"
          },
          {
            "id": "11-science-041-08",
            "chapterNo": 8,
            "title": "Sequence and Series"
          },
          {
            "id": "11-science-041-09",
            "chapterNo": 9,
            "title": "Straight Lines"
          },
          {
            "id": "11-science-041-10",
            "chapterNo": 10,
            "title": "Conic Sections"
          },
          {
            "id": "11-science-041-11",
            "chapterNo": 11,
            "title": "Introduction to Three-dimensional Geometry"
          },
          {
            "id": "11-science-041-12",
            "chapterNo": 12,
            "title": "Limits and Derivatives"
          },
          {
            "id": "11-science-041-13",
            "chapterNo": 13,
            "title": "Statistics"
          },
          {
            "id": "11-science-041-14",
            "chapterNo": 14,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "083",
        "name": "Computer Science",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "11-science-083-01",
            "chapterNo": 1,
            "title": "Computer Systems and Organisation"
          },
          {
            "id": "11-science-083-02",
            "chapterNo": 2,
            "title": "Boolean Logic, Number Systems and Encoding Schemes"
          },
          {
            "id": "11-science-083-03",
            "chapterNo": 3,
            "title": "Problem Solving and Python Basics"
          },
          {
            "id": "11-science-083-04",
            "chapterNo": 4,
            "title": "Flow of Control: Conditionals and Loops"
          },
          {
            "id": "11-science-083-05",
            "chapterNo": 5,
            "title": "Strings"
          },
          {
            "id": "11-science-083-06",
            "chapterNo": 6,
            "title": "Lists and Tuples"
          },
          {
            "id": "11-science-083-07",
            "chapterNo": 7,
            "title": "Dictionaries and Python Modules"
          },
          {
            "id": "11-science-083-08",
            "chapterNo": 8,
            "title": "Society, Law and Ethics"
          }
        ]
      },
      {
        "code": "046",
        "name": "Engineering Graphics",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "11-science-046-01",
            "chapterNo": 1,
            "title": "Introduction, Lettering and Dimensioning (SP 46:2003)"
          },
          {
            "id": "11-science-046-02",
            "chapterNo": 2,
            "title": "Construction of Lines, Angles and Rectilinear Figures"
          },
          {
            "id": "11-science-046-03",
            "chapterNo": 3,
            "title": "Construction of Circles, Inscribing and Circumscribing Polygons"
          },
          {
            "id": "11-science-046-04",
            "chapterNo": 4,
            "title": "Orthographic Projection of Points and Lines"
          },
          {
            "id": "11-science-046-05",
            "chapterNo": 5,
            "title": "Orthographic Projection of Regular Plane Figures"
          },
          {
            "id": "11-science-046-06",
            "chapterNo": 6,
            "title": "Orthographic Projection of Right Regular Solids"
          },
          {
            "id": "11-science-046-07",
            "chapterNo": 7,
            "title": "Section of Right Regular Solids"
          },
          {
            "id": "11-science-046-08",
            "chapterNo": 8,
            "title": "Orthographic Projections of Simple Machine Blocks"
          },
          {
            "id": "11-science-046-09",
            "chapterNo": 9,
            "title": "Isometric Projection of Laminae (Plane Figures)"
          }
        ]
      },
      {
        "code": "064",
        "name": "Home Science",
        "accentColor": "#a87b8a",
        "chapters": [
          {
            "id": "11-science-064-01",
            "chapterNo": 1,
            "title": "Introduction to Home Science"
          },
          {
            "id": "11-science-064-02",
            "chapterNo": 2,
            "title": "Understanding the Self"
          },
          {
            "id": "11-science-064-03",
            "chapterNo": 3,
            "title": "Food, Nutrition, Health and Fitness"
          },
          {
            "id": "11-science-064-04",
            "chapterNo": 4,
            "title": "Management of Resources"
          },
          {
            "id": "11-science-064-05",
            "chapterNo": 5,
            "title": "Fabric Around Us"
          },
          {
            "id": "11-science-064-06",
            "chapterNo": 6,
            "title": "Media and Communication Technology"
          },
          {
            "id": "11-science-064-07",
            "chapterNo": 7,
            "title": "Concerns and Needs in Diverse Contexts"
          },
          {
            "id": "11-science-064-08",
            "chapterNo": 8,
            "title": "Nutrition, Health and Well-being"
          },
          {
            "id": "11-science-064-09",
            "chapterNo": 9,
            "title": "Our Apparel"
          },
          {
            "id": "11-science-064-10",
            "chapterNo": 10,
            "title": "Financial Management and Planning"
          },
          {
            "id": "11-science-064-11",
            "chapterNo": 11,
            "title": "Care and Maintenance of Fabrics"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "11-science-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen Passages & Note-Making)"
          },
          {
            "id": "11-science-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Advertisements, Poster, Speech & Debate)"
          },
          {
            "id": "11-science-301-03",
            "chapterNo": 3,
            "title": "Grammar (Tenses, Clauses & Sentence Transformation)"
          },
          {
            "id": "11-science-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-science-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-science-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-science-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-science-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-science-301-09",
            "chapterNo": 9,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-science-301-10",
            "chapterNo": 10,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-science-301-11",
            "chapterNo": 11,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-science-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-science-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 5: Father to Son"
          },
          {
            "id": "11-science-301-14",
            "chapterNo": 14,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-science-301-15",
            "chapterNo": 15,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-science-301-16",
            "chapterNo": 16,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-science-301-17",
            "chapterNo": 17,
            "title": "Snapshots, Lesson 4: Birth"
          },
          {
            "id": "11-science-301-18",
            "chapterNo": 18,
            "title": "Snapshots, Lesson 5: The Tale of Melon City"
          }
        ]
      },
      {
        "code": "065",
        "name": "Informatics Practices",
        "accentColor": "#7798a8",
        "chapters": [
          {
            "id": "11-science-065-01",
            "chapterNo": 1,
            "title": "Introduction to Computer System"
          },
          {
            "id": "11-science-065-02",
            "chapterNo": 2,
            "title": "Python Basics and Control Statements"
          },
          {
            "id": "11-science-065-03",
            "chapterNo": 3,
            "title": "Lists and Dictionaries in Python"
          },
          {
            "id": "11-science-065-04",
            "chapterNo": 4,
            "title": "Introduction to NumPy Arrays"
          },
          {
            "id": "11-science-065-05",
            "chapterNo": 5,
            "title": "Database Concepts and Structured Query Language (SQL)"
          },
          {
            "id": "11-science-065-06",
            "chapterNo": 6,
            "title": "Introduction to Emerging Trends (AI, IoT, Cloud & Blockchain)"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "11-science-048-01",
            "chapterNo": 1,
            "title": "Changing Trends and Careers in Physical Education"
          },
          {
            "id": "11-science-048-02",
            "chapterNo": 2,
            "title": "Olympism Value Education"
          },
          {
            "id": "11-science-048-03",
            "chapterNo": 3,
            "title": "Yoga"
          },
          {
            "id": "11-science-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for Children with Special Needs"
          },
          {
            "id": "11-science-048-05",
            "chapterNo": 5,
            "title": "Physical Fitness, Wellness, and Lifestyle"
          },
          {
            "id": "11-science-048-06",
            "chapterNo": 6,
            "title": "Test, Measurement and Evaluation"
          },
          {
            "id": "11-science-048-07",
            "chapterNo": 7,
            "title": "Fundamentals of Anatomy and Physiology in Sports"
          },
          {
            "id": "11-science-048-08",
            "chapterNo": 8,
            "title": "Fundamentals of Kinesiology and Biomechanics in Sports"
          },
          {
            "id": "11-science-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "11-science-048-10",
            "chapterNo": 10,
            "title": "Training and Doping in Sports"
          }
        ]
      }
    ]
  },
  {
    "classCode": "11",
    "stream": "commerce",
    "label": "Class 11 · Commerce",
    "subjects": [
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-commerce-041-01",
            "chapterNo": 1,
            "title": "Sets"
          },
          {
            "id": "11-commerce-041-02",
            "chapterNo": 2,
            "title": "Relations and Functions"
          },
          {
            "id": "11-commerce-041-03",
            "chapterNo": 3,
            "title": "Trigonometric Functions"
          },
          {
            "id": "11-commerce-041-04",
            "chapterNo": 4,
            "title": "Complex Numbers and Quadratic Equations"
          },
          {
            "id": "11-commerce-041-05",
            "chapterNo": 5,
            "title": "Linear Inequalities"
          },
          {
            "id": "11-commerce-041-06",
            "chapterNo": 6,
            "title": "Permutations and Combinations"
          },
          {
            "id": "11-commerce-041-07",
            "chapterNo": 7,
            "title": "Binomial Theorem"
          },
          {
            "id": "11-commerce-041-08",
            "chapterNo": 8,
            "title": "Sequence and Series"
          },
          {
            "id": "11-commerce-041-09",
            "chapterNo": 9,
            "title": "Straight Lines"
          },
          {
            "id": "11-commerce-041-10",
            "chapterNo": 10,
            "title": "Conic Sections"
          },
          {
            "id": "11-commerce-041-11",
            "chapterNo": 11,
            "title": "Introduction to Three-dimensional Geometry"
          },
          {
            "id": "11-commerce-041-12",
            "chapterNo": 12,
            "title": "Limits and Derivatives"
          },
          {
            "id": "11-commerce-041-13",
            "chapterNo": 13,
            "title": "Statistics"
          },
          {
            "id": "11-commerce-041-14",
            "chapterNo": 14,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "055",
        "name": "Accountancy",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "11-commerce-055-01",
            "chapterNo": 1,
            "title": "Introduction to Accounting"
          },
          {
            "id": "11-commerce-055-02",
            "chapterNo": 2,
            "title": "Basic Accounting Terms"
          },
          {
            "id": "11-commerce-055-03",
            "chapterNo": 3,
            "title": "Theory Base of Accounting"
          },
          {
            "id": "11-commerce-055-04",
            "chapterNo": 4,
            "title": "Recording of Business Transactions and Ledger"
          },
          {
            "id": "11-commerce-055-05",
            "chapterNo": 5,
            "title": "Special Purpose Books (Cash & Subsidiary Books)"
          },
          {
            "id": "11-commerce-055-06",
            "chapterNo": 6,
            "title": "Bank Reconciliation Statement"
          },
          {
            "id": "11-commerce-055-07",
            "chapterNo": 7,
            "title": "Depreciation, Provisions and Reserves"
          },
          {
            "id": "11-commerce-055-08",
            "chapterNo": 8,
            "title": "Trial Balance and Rectification of Errors"
          },
          {
            "id": "11-commerce-055-09",
            "chapterNo": 9,
            "title": "Financial Statements of Sole Proprietorship"
          },
          {
            "id": "11-commerce-055-10",
            "chapterNo": 10,
            "title": "Accounts from Incomplete Records"
          }
        ]
      },
      {
        "code": "054",
        "name": "Business Studies",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "11-commerce-054-01",
            "chapterNo": 1,
            "title": "Evolution and Fundamentals of Business"
          },
          {
            "id": "11-commerce-054-02",
            "chapterNo": 2,
            "title": "Forms of Business Organisations"
          },
          {
            "id": "11-commerce-054-03",
            "chapterNo": 3,
            "title": "Public, Private and Global Enterprises"
          },
          {
            "id": "11-commerce-054-04",
            "chapterNo": 4,
            "title": "Business Services"
          },
          {
            "id": "11-commerce-054-05",
            "chapterNo": 5,
            "title": "Emerging Modes of Business"
          },
          {
            "id": "11-commerce-054-06",
            "chapterNo": 6,
            "title": "Social Responsibility of Business and Business Ethics"
          },
          {
            "id": "11-commerce-054-07",
            "chapterNo": 7,
            "title": "Sources of Business Finance"
          },
          {
            "id": "11-commerce-054-08",
            "chapterNo": 8,
            "title": "Small Business and Enterprises"
          },
          {
            "id": "11-commerce-054-09",
            "chapterNo": 9,
            "title": "Internal Trade"
          },
          {
            "id": "11-commerce-054-10",
            "chapterNo": 10,
            "title": "International Trade"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "11-commerce-030-01",
            "chapterNo": 1,
            "title": "Statistics: Introduction"
          },
          {
            "id": "11-commerce-030-02",
            "chapterNo": 2,
            "title": "Collection and Organisation of Data"
          },
          {
            "id": "11-commerce-030-03",
            "chapterNo": 3,
            "title": "Presentation of Data"
          },
          {
            "id": "11-commerce-030-04",
            "chapterNo": 4,
            "title": "Measures of Central Tendency (Mean, Median, Mode)"
          },
          {
            "id": "11-commerce-030-05",
            "chapterNo": 5,
            "title": "Correlation and Index Numbers"
          },
          {
            "id": "11-commerce-030-06",
            "chapterNo": 6,
            "title": "Microeconomics: Introduction and Central Problems"
          },
          {
            "id": "11-commerce-030-07",
            "chapterNo": 7,
            "title": "Consumer’s Equilibrium and Demand"
          },
          {
            "id": "11-commerce-030-08",
            "chapterNo": 8,
            "title": "Production Function, Cost and Revenue"
          },
          {
            "id": "11-commerce-030-09",
            "chapterNo": 9,
            "title": "Producer’s Equilibrium and Supply"
          },
          {
            "id": "11-commerce-030-10",
            "chapterNo": 10,
            "title": "Forms of Market and Price Determination under Perfect Competition"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "11-commerce-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen Passages & Note-Making)"
          },
          {
            "id": "11-commerce-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Advertisements, Poster, Speech & Debate)"
          },
          {
            "id": "11-commerce-301-03",
            "chapterNo": 3,
            "title": "Grammar (Tenses, Clauses & Sentence Transformation)"
          },
          {
            "id": "11-commerce-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-commerce-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-commerce-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-commerce-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-commerce-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-commerce-301-09",
            "chapterNo": 9,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-commerce-301-10",
            "chapterNo": 10,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-commerce-301-11",
            "chapterNo": 11,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-commerce-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-commerce-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 5: Father to Son"
          },
          {
            "id": "11-commerce-301-14",
            "chapterNo": 14,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-commerce-301-15",
            "chapterNo": 15,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-commerce-301-16",
            "chapterNo": 16,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-commerce-301-17",
            "chapterNo": 17,
            "title": "Snapshots, Lesson 4: Birth"
          },
          {
            "id": "11-commerce-301-18",
            "chapterNo": 18,
            "title": "Snapshots, Lesson 5: The Tale of Melon City"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi (Elective)",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "11-commerce-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध एवं रचनात्मक दृश्य लेखन"
          },
          {
            "id": "11-commerce-002-02",
            "chapterNo": 2,
            "title": "अभिव्यक्ति और माध्यम: जनसंचार माध्यम एवं पत्रकारिता के विविध आयाम"
          },
          {
            "id": "11-commerce-002-03",
            "chapterNo": 3,
            "title": "अभिव्यक्ति और माध्यम: डायरी लिखने की कला एवं कथा-पटकथा"
          },
          {
            "id": "11-commerce-002-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम: कार्यालयी लेखन, स्ववृत्त और आवेदन पत्र"
          },
          {
            "id": "11-commerce-002-05",
            "chapterNo": 5,
            "title": "अंतरा भाग-1, गद्य 1: ईदगाह (प्रेमचंद)"
          },
          {
            "id": "11-commerce-002-06",
            "chapterNo": 6,
            "title": "अंतरा भाग-1, गद्य 2: दोपहर का भोजन (अमरकांत)"
          },
          {
            "id": "11-commerce-002-07",
            "chapterNo": 7,
            "title": "अंतरा भाग-1, गद्य 3: टॉर्च बेचने वाले (हरिशंकर परसाई)"
          },
          {
            "id": "11-commerce-002-08",
            "chapterNo": 8,
            "title": "अंतरा भाग-1, गद्य 4: गूँगे (रांगेय राघव)"
          },
          {
            "id": "11-commerce-002-09",
            "chapterNo": 9,
            "title": "अंतरा भाग-1, गद्य 5: ज्योतिबा फुले (सुधा अरोड़ा)"
          },
          {
            "id": "11-commerce-002-10",
            "chapterNo": 10,
            "title": "अंतरा भाग-1, गद्य 6: खानाबदोश (ओमप्रकाश वाल्मीकि)"
          },
          {
            "id": "11-commerce-002-11",
            "chapterNo": 11,
            "title": "अंतरा भाग-1, गद्य 7: उसकी माँ (पांडेय बेचन शर्मा 'उग्र')"
          },
          {
            "id": "11-commerce-002-12",
            "chapterNo": 12,
            "title": "अंतरा भाग-1, गद्य 8: भारतवर्ष की उन्नति कैसे हो सकती है? (भारतेंदु हरिश्चंद्र)"
          },
          {
            "id": "11-commerce-002-13",
            "chapterNo": 13,
            "title": "अंतरा भाग-1, काव्य 1: पद — अरे इन दोहुन राह न पाई / बालम आवो हमारे गेह रे (कबीरदास)"
          },
          {
            "id": "11-commerce-002-14",
            "chapterNo": 14,
            "title": "अंतरा भाग-1, काव्य 2: पद — खेलन में को काको गुसैयाँ / मुरली तऊ गुपालहिं भावति (सूरदास)"
          },
          {
            "id": "11-commerce-002-15",
            "chapterNo": 15,
            "title": "अंतरा भाग-1, काव्य 3: हँसी की चोट / सपना / दरबार (देव)"
          },
          {
            "id": "11-commerce-002-16",
            "chapterNo": 16,
            "title": "अंतरा भाग-1, काव्य 4: संध्या के बाद (सुमित्रानंदन पंत)"
          },
          {
            "id": "11-commerce-002-17",
            "chapterNo": 17,
            "title": "अंतरा भाग-1, काव्य 5: जाग तुझको दूर जाना (महादेवी वर्मा)"
          },
          {
            "id": "11-commerce-002-18",
            "chapterNo": 18,
            "title": "अंतरा भाग-1, काव्य 6: बादल को घिरते देखा है (नागार्जुन)"
          },
          {
            "id": "11-commerce-002-19",
            "chapterNo": 19,
            "title": "अंतरा भाग-1, काव्य 7: हस्तक्षेप (श्रीकांत वर्मा)"
          },
          {
            "id": "11-commerce-002-20",
            "chapterNo": 20,
            "title": "अंतरा भाग-1, काव्य 8: घर में वापसी (धूमिल)"
          },
          {
            "id": "11-commerce-002-21",
            "chapterNo": 21,
            "title": "अंतराल भाग-1, पाठ 1: हुसैन की कहानी अपनी ज़बानी (मकबूल फ़िदा हुसैन)"
          },
          {
            "id": "11-commerce-002-22",
            "chapterNo": 22,
            "title": "अंतराल भाग-1, पाठ 2: आवारा मसीहा (विष्णु प्रभाकर)"
          }
        ]
      },
      {
        "code": "065",
        "name": "Informatics Practices",
        "accentColor": "#7798a8",
        "chapters": [
          {
            "id": "11-commerce-065-01",
            "chapterNo": 1,
            "title": "Introduction to Computer System"
          },
          {
            "id": "11-commerce-065-02",
            "chapterNo": 2,
            "title": "Python Basics and Control Statements"
          },
          {
            "id": "11-commerce-065-03",
            "chapterNo": 3,
            "title": "Lists and Dictionaries in Python"
          },
          {
            "id": "11-commerce-065-04",
            "chapterNo": 4,
            "title": "Introduction to NumPy Arrays"
          },
          {
            "id": "11-commerce-065-05",
            "chapterNo": 5,
            "title": "Database Concepts and Structured Query Language (SQL)"
          },
          {
            "id": "11-commerce-065-06",
            "chapterNo": 6,
            "title": "Introduction to Emerging Trends (AI, IoT, Cloud & Blockchain)"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "11-commerce-048-01",
            "chapterNo": 1,
            "title": "Changing Trends and Careers in Physical Education"
          },
          {
            "id": "11-commerce-048-02",
            "chapterNo": 2,
            "title": "Olympism Value Education"
          },
          {
            "id": "11-commerce-048-03",
            "chapterNo": 3,
            "title": "Yoga"
          },
          {
            "id": "11-commerce-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for Children with Special Needs"
          },
          {
            "id": "11-commerce-048-05",
            "chapterNo": 5,
            "title": "Physical Fitness, Wellness, and Lifestyle"
          },
          {
            "id": "11-commerce-048-06",
            "chapterNo": 6,
            "title": "Test, Measurement and Evaluation"
          },
          {
            "id": "11-commerce-048-07",
            "chapterNo": 7,
            "title": "Fundamentals of Anatomy and Physiology in Sports"
          },
          {
            "id": "11-commerce-048-08",
            "chapterNo": 8,
            "title": "Fundamentals of Kinesiology and Biomechanics in Sports"
          },
          {
            "id": "11-commerce-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "11-commerce-048-10",
            "chapterNo": 10,
            "title": "Training and Doping in Sports"
          }
        ]
      }
    ]
  },
  {
    "classCode": "11",
    "stream": "humanities",
    "label": "Class 11 · Humanities",
    "subjects": [
      {
        "code": "029",
        "name": "Geography",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "11-humanities-029-01",
            "chapterNo": 1,
            "title": "Geography as a Discipline"
          },
          {
            "id": "11-humanities-029-02",
            "chapterNo": 2,
            "title": "The Origin and Evolution of the Earth"
          },
          {
            "id": "11-humanities-029-03",
            "chapterNo": 3,
            "title": "Interior of the Earth"
          },
          {
            "id": "11-humanities-029-04",
            "chapterNo": 4,
            "title": "Distribution of Oceans and Continents"
          },
          {
            "id": "11-humanities-029-05",
            "chapterNo": 5,
            "title": "Geomorphic Processes"
          },
          {
            "id": "11-humanities-029-06",
            "chapterNo": 6,
            "title": "Landforms and their Evolution"
          },
          {
            "id": "11-humanities-029-07",
            "chapterNo": 7,
            "title": "Composition and Structure of Atmosphere"
          },
          {
            "id": "11-humanities-029-08",
            "chapterNo": 8,
            "title": "Solar Radiation, Heat Balance and Temperature"
          },
          {
            "id": "11-humanities-029-09",
            "chapterNo": 9,
            "title": "Atmospheric Circulations and Weather Systems"
          },
          {
            "id": "11-humanities-029-10",
            "chapterNo": 10,
            "title": "Water in the Atmosphere"
          },
          {
            "id": "11-humanities-029-11",
            "chapterNo": 11,
            "title": "World Climate and Climate Change (Internal Assessment)"
          },
          {
            "id": "11-humanities-029-12",
            "chapterNo": 12,
            "title": "Water (Oceans)"
          },
          {
            "id": "11-humanities-029-13",
            "chapterNo": 13,
            "title": "Movements of Ocean Water"
          },
          {
            "id": "11-humanities-029-14",
            "chapterNo": 14,
            "title": "Biodiversity and Conservation (Internal Assessment)"
          },
          {
            "id": "11-humanities-029-15",
            "chapterNo": 15,
            "title": "India: Location"
          },
          {
            "id": "11-humanities-029-16",
            "chapterNo": 16,
            "title": "Structure and Physiography"
          },
          {
            "id": "11-humanities-029-17",
            "chapterNo": 17,
            "title": "Drainage System"
          },
          {
            "id": "11-humanities-029-18",
            "chapterNo": 18,
            "title": "Climate"
          },
          {
            "id": "11-humanities-029-19",
            "chapterNo": 19,
            "title": "Natural Vegetation"
          },
          {
            "id": "11-humanities-029-20",
            "chapterNo": 20,
            "title": "Natural Hazards and Disasters (Internal Assessment)"
          },
          {
            "id": "11-humanities-029-21",
            "chapterNo": 21,
            "title": "Practical: Introduction to Maps"
          },
          {
            "id": "11-humanities-029-22",
            "chapterNo": 22,
            "title": "Practical: Map Scale"
          },
          {
            "id": "11-humanities-029-23",
            "chapterNo": 23,
            "title": "Practical: Latitude, Longitude and Time"
          },
          {
            "id": "11-humanities-029-24",
            "chapterNo": 24,
            "title": "Practical: Map Projections"
          },
          {
            "id": "11-humanities-029-25",
            "chapterNo": 25,
            "title": "Practical: Topographical Maps"
          },
          {
            "id": "11-humanities-029-26",
            "chapterNo": 26,
            "title": "Practical: Introduction to Remote Sensing"
          }
        ]
      },
      {
        "code": "027",
        "name": "History",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-humanities-027-01",
            "chapterNo": 1,
            "title": "Writing and City Life"
          },
          {
            "id": "11-humanities-027-02",
            "chapterNo": 2,
            "title": "An Empire across Three Continents"
          },
          {
            "id": "11-humanities-027-03",
            "chapterNo": 3,
            "title": "Nomadic Empires"
          },
          {
            "id": "11-humanities-027-04",
            "chapterNo": 4,
            "title": "The Three Orders"
          },
          {
            "id": "11-humanities-027-05",
            "chapterNo": 5,
            "title": "Changing Cultural Traditions"
          },
          {
            "id": "11-humanities-027-06",
            "chapterNo": 6,
            "title": "Displacing Indigenous Peoples"
          },
          {
            "id": "11-humanities-027-07",
            "chapterNo": 7,
            "title": "Paths to Modernisation"
          }
        ]
      },
      {
        "code": "028",
        "name": "Political Science",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "11-humanities-028-01",
            "chapterNo": 1,
            "title": "Constitution: Why and How?"
          },
          {
            "id": "11-humanities-028-02",
            "chapterNo": 2,
            "title": "Rights in the Indian Constitution"
          },
          {
            "id": "11-humanities-028-03",
            "chapterNo": 3,
            "title": "Election and Representation"
          },
          {
            "id": "11-humanities-028-04",
            "chapterNo": 4,
            "title": "Executive"
          },
          {
            "id": "11-humanities-028-05",
            "chapterNo": 5,
            "title": "Legislature"
          },
          {
            "id": "11-humanities-028-06",
            "chapterNo": 6,
            "title": "Judiciary"
          },
          {
            "id": "11-humanities-028-07",
            "chapterNo": 7,
            "title": "Federalism"
          },
          {
            "id": "11-humanities-028-08",
            "chapterNo": 8,
            "title": "Local Governments"
          },
          {
            "id": "11-humanities-028-09",
            "chapterNo": 9,
            "title": "Constitution as a Living Document"
          },
          {
            "id": "11-humanities-028-10",
            "chapterNo": 10,
            "title": "The Philosophy of the Constitution"
          },
          {
            "id": "11-humanities-028-11",
            "chapterNo": 11,
            "title": "Political Theory: An Introduction"
          },
          {
            "id": "11-humanities-028-12",
            "chapterNo": 12,
            "title": "Freedom"
          },
          {
            "id": "11-humanities-028-13",
            "chapterNo": 13,
            "title": "Equality"
          },
          {
            "id": "11-humanities-028-14",
            "chapterNo": 14,
            "title": "Social Justice"
          },
          {
            "id": "11-humanities-028-15",
            "chapterNo": 15,
            "title": "Rights"
          },
          {
            "id": "11-humanities-028-16",
            "chapterNo": 16,
            "title": "Citizenship"
          },
          {
            "id": "11-humanities-028-17",
            "chapterNo": 17,
            "title": "Nationalism"
          },
          {
            "id": "11-humanities-028-18",
            "chapterNo": 18,
            "title": "Secularism"
          }
        ]
      },
      {
        "code": "039",
        "name": "Sociology",
        "accentColor": "#a87b8a",
        "chapters": [
          {
            "id": "11-humanities-039-01",
            "chapterNo": 1,
            "title": "Sociology, Society and its Relationship with Other Social Sciences"
          },
          {
            "id": "11-humanities-039-02",
            "chapterNo": 2,
            "title": "Terms, Concepts and their Use in Sociology"
          },
          {
            "id": "11-humanities-039-03",
            "chapterNo": 3,
            "title": "Understanding Social Institutions"
          },
          {
            "id": "11-humanities-039-04",
            "chapterNo": 4,
            "title": "Culture and Socialization"
          },
          {
            "id": "11-humanities-039-05",
            "chapterNo": 5,
            "title": "Social Change and Social Order in Rural and Urban Society"
          },
          {
            "id": "11-humanities-039-06",
            "chapterNo": 6,
            "title": "Introducing Western Sociologists"
          },
          {
            "id": "11-humanities-039-07",
            "chapterNo": 7,
            "title": "Indian Sociologists"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "11-humanities-030-01",
            "chapterNo": 1,
            "title": "Statistics: Introduction"
          },
          {
            "id": "11-humanities-030-02",
            "chapterNo": 2,
            "title": "Collection and Organisation of Data"
          },
          {
            "id": "11-humanities-030-03",
            "chapterNo": 3,
            "title": "Presentation of Data"
          },
          {
            "id": "11-humanities-030-04",
            "chapterNo": 4,
            "title": "Measures of Central Tendency (Mean, Median, Mode)"
          },
          {
            "id": "11-humanities-030-05",
            "chapterNo": 5,
            "title": "Correlation and Index Numbers"
          },
          {
            "id": "11-humanities-030-06",
            "chapterNo": 6,
            "title": "Microeconomics: Introduction and Central Problems"
          },
          {
            "id": "11-humanities-030-07",
            "chapterNo": 7,
            "title": "Consumer’s Equilibrium and Demand"
          },
          {
            "id": "11-humanities-030-08",
            "chapterNo": 8,
            "title": "Production Function, Cost and Revenue"
          },
          {
            "id": "11-humanities-030-09",
            "chapterNo": 9,
            "title": "Producer’s Equilibrium and Supply"
          },
          {
            "id": "11-humanities-030-10",
            "chapterNo": 10,
            "title": "Forms of Market and Price Determination under Perfect Competition"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "11-humanities-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen Passages & Note-Making)"
          },
          {
            "id": "11-humanities-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Advertisements, Poster, Speech & Debate)"
          },
          {
            "id": "11-humanities-301-03",
            "chapterNo": 3,
            "title": "Grammar (Tenses, Clauses & Sentence Transformation)"
          },
          {
            "id": "11-humanities-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-humanities-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-humanities-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-humanities-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-humanities-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-humanities-301-09",
            "chapterNo": 9,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-humanities-301-10",
            "chapterNo": 10,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-humanities-301-11",
            "chapterNo": 11,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-humanities-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-humanities-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 5: Father to Son"
          },
          {
            "id": "11-humanities-301-14",
            "chapterNo": 14,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-humanities-301-15",
            "chapterNo": 15,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-humanities-301-16",
            "chapterNo": 16,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-humanities-301-17",
            "chapterNo": 17,
            "title": "Snapshots, Lesson 4: Birth"
          },
          {
            "id": "11-humanities-301-18",
            "chapterNo": 18,
            "title": "Snapshots, Lesson 5: The Tale of Melon City"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi (Elective)",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "11-humanities-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध एवं रचनात्मक दृश्य लेखन"
          },
          {
            "id": "11-humanities-002-02",
            "chapterNo": 2,
            "title": "अभिव्यक्ति और माध्यम: जनसंचार माध्यम एवं पत्रकारिता के विविध आयाम"
          },
          {
            "id": "11-humanities-002-03",
            "chapterNo": 3,
            "title": "अभिव्यक्ति और माध्यम: डायरी लिखने की कला एवं कथा-पटकथा"
          },
          {
            "id": "11-humanities-002-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम: कार्यालयी लेखन, स्ववृत्त और आवेदन पत्र"
          },
          {
            "id": "11-humanities-002-05",
            "chapterNo": 5,
            "title": "अंतरा भाग-1, गद्य 1: ईदगाह (प्रेमचंद)"
          },
          {
            "id": "11-humanities-002-06",
            "chapterNo": 6,
            "title": "अंतरा भाग-1, गद्य 2: दोपहर का भोजन (अमरकांत)"
          },
          {
            "id": "11-humanities-002-07",
            "chapterNo": 7,
            "title": "अंतरा भाग-1, गद्य 3: टॉर्च बेचने वाले (हरिशंकर परसाई)"
          },
          {
            "id": "11-humanities-002-08",
            "chapterNo": 8,
            "title": "अंतरा भाग-1, गद्य 4: गूँगे (रांगेय राघव)"
          },
          {
            "id": "11-humanities-002-09",
            "chapterNo": 9,
            "title": "अंतरा भाग-1, गद्य 5: ज्योतिबा फुले (सुधा अरोड़ा)"
          },
          {
            "id": "11-humanities-002-10",
            "chapterNo": 10,
            "title": "अंतरा भाग-1, गद्य 6: खानाबदोश (ओमप्रकाश वाल्मीकि)"
          },
          {
            "id": "11-humanities-002-11",
            "chapterNo": 11,
            "title": "अंतरा भाग-1, गद्य 7: उसकी माँ (पांडेय बेचन शर्मा 'उग्र')"
          },
          {
            "id": "11-humanities-002-12",
            "chapterNo": 12,
            "title": "अंतरा भाग-1, गद्य 8: भारतवर्ष की उन्नति कैसे हो सकती है? (भारतेंदु हरिश्चंद्र)"
          },
          {
            "id": "11-humanities-002-13",
            "chapterNo": 13,
            "title": "अंतरा भाग-1, काव्य 1: पद — अरे इन दोहुन राह न पाई / बालम आवो हमारे गेह रे (कबीरदास)"
          },
          {
            "id": "11-humanities-002-14",
            "chapterNo": 14,
            "title": "अंतरा भाग-1, काव्य 2: पद — खेलन में को काको गुसैयाँ / मुरली तऊ गुपालहिं भावति (सूरदास)"
          },
          {
            "id": "11-humanities-002-15",
            "chapterNo": 15,
            "title": "अंतरा भाग-1, काव्य 3: हँसी की चोट / सपना / दरबार (देव)"
          },
          {
            "id": "11-humanities-002-16",
            "chapterNo": 16,
            "title": "अंतरा भाग-1, काव्य 4: संध्या के बाद (सुमित्रानंदन पंत)"
          },
          {
            "id": "11-humanities-002-17",
            "chapterNo": 17,
            "title": "अंतरा भाग-1, काव्य 5: जाग तुझको दूर जाना (महादेवी वर्मा)"
          },
          {
            "id": "11-humanities-002-18",
            "chapterNo": 18,
            "title": "अंतरा भाग-1, काव्य 6: बादल को घिरते देखा है (नागार्जुन)"
          },
          {
            "id": "11-humanities-002-19",
            "chapterNo": 19,
            "title": "अंतरा भाग-1, काव्य 7: हस्तक्षेप (श्रीकांत वर्मा)"
          },
          {
            "id": "11-humanities-002-20",
            "chapterNo": 20,
            "title": "अंतरा भाग-1, काव्य 8: घर में वापसी (धूमिल)"
          },
          {
            "id": "11-humanities-002-21",
            "chapterNo": 21,
            "title": "अंतराल भाग-1, पाठ 1: हुसैन की कहानी अपनी ज़बानी (मकबूल फ़िदा हुसैन)"
          },
          {
            "id": "11-humanities-002-22",
            "chapterNo": 22,
            "title": "अंतराल भाग-1, पाठ 2: आवारा मसीहा (विष्णु प्रभाकर)"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "11-humanities-048-01",
            "chapterNo": 1,
            "title": "Changing Trends and Careers in Physical Education"
          },
          {
            "id": "11-humanities-048-02",
            "chapterNo": 2,
            "title": "Olympism Value Education"
          },
          {
            "id": "11-humanities-048-03",
            "chapterNo": 3,
            "title": "Yoga"
          },
          {
            "id": "11-humanities-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for Children with Special Needs"
          },
          {
            "id": "11-humanities-048-05",
            "chapterNo": 5,
            "title": "Physical Fitness, Wellness, and Lifestyle"
          },
          {
            "id": "11-humanities-048-06",
            "chapterNo": 6,
            "title": "Test, Measurement and Evaluation"
          },
          {
            "id": "11-humanities-048-07",
            "chapterNo": 7,
            "title": "Fundamentals of Anatomy and Physiology in Sports"
          },
          {
            "id": "11-humanities-048-08",
            "chapterNo": 8,
            "title": "Fundamentals of Kinesiology and Biomechanics in Sports"
          },
          {
            "id": "11-humanities-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "11-humanities-048-10",
            "chapterNo": 10,
            "title": "Training and Doping in Sports"
          }
        ]
      }
    ]
  },
  {
    "classCode": "12",
    "stream": "science",
    "label": "Class 12 · Science",
    "subjects": [
      {
        "code": "042",
        "name": "Physics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-science-042-01",
            "chapterNo": 1,
            "title": "Electric Charges and Fields"
          },
          {
            "id": "12-science-042-02",
            "chapterNo": 2,
            "title": "Electrostatic Potential and Capacitance"
          },
          {
            "id": "12-science-042-03",
            "chapterNo": 3,
            "title": "Current Electricity"
          },
          {
            "id": "12-science-042-04",
            "chapterNo": 4,
            "title": "Moving Charges and Magnetism"
          },
          {
            "id": "12-science-042-05",
            "chapterNo": 5,
            "title": "Magnetism and Matter"
          },
          {
            "id": "12-science-042-06",
            "chapterNo": 6,
            "title": "Electromagnetic Induction"
          },
          {
            "id": "12-science-042-07",
            "chapterNo": 7,
            "title": "Alternating Current"
          },
          {
            "id": "12-science-042-08",
            "chapterNo": 8,
            "title": "Electromagnetic Waves"
          },
          {
            "id": "12-science-042-09",
            "chapterNo": 9,
            "title": "Ray Optics and Optical Instruments"
          },
          {
            "id": "12-science-042-10",
            "chapterNo": 10,
            "title": "Wave Optics"
          },
          {
            "id": "12-science-042-11",
            "chapterNo": 11,
            "title": "Dual Nature of Radiation and Matter"
          },
          {
            "id": "12-science-042-12",
            "chapterNo": 12,
            "title": "Atoms"
          },
          {
            "id": "12-science-042-13",
            "chapterNo": 13,
            "title": "Nuclei"
          },
          {
            "id": "12-science-042-14",
            "chapterNo": 14,
            "title": "Semiconductor Electronics: Materials, Devices and Simple Circuits"
          }
        ]
      },
      {
        "code": "043",
        "name": "Chemistry",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "12-science-043-01",
            "chapterNo": 1,
            "title": "Solutions"
          },
          {
            "id": "12-science-043-02",
            "chapterNo": 2,
            "title": "Electrochemistry"
          },
          {
            "id": "12-science-043-03",
            "chapterNo": 3,
            "title": "Chemical Kinetics"
          },
          {
            "id": "12-science-043-04",
            "chapterNo": 4,
            "title": "The d- and f-Block Elements"
          },
          {
            "id": "12-science-043-05",
            "chapterNo": 5,
            "title": "Coordination Compounds"
          },
          {
            "id": "12-science-043-06",
            "chapterNo": 6,
            "title": "Haloalkanes and Haloarenes"
          },
          {
            "id": "12-science-043-07",
            "chapterNo": 7,
            "title": "Alcohols, Phenols and Ethers"
          },
          {
            "id": "12-science-043-08",
            "chapterNo": 8,
            "title": "Aldehydes, Ketones and Carboxylic Acids"
          },
          {
            "id": "12-science-043-09",
            "chapterNo": 9,
            "title": "Amines"
          },
          {
            "id": "12-science-043-10",
            "chapterNo": 10,
            "title": "Biomolecules"
          }
        ]
      },
      {
        "code": "044",
        "name": "Biology",
        "accentColor": "#8ca472",
        "chapters": [
          {
            "id": "12-science-044-01",
            "chapterNo": 1,
            "title": "Sexual Reproduction in Flowering Plants"
          },
          {
            "id": "12-science-044-02",
            "chapterNo": 2,
            "title": "Human Reproduction"
          },
          {
            "id": "12-science-044-03",
            "chapterNo": 3,
            "title": "Reproductive Health"
          },
          {
            "id": "12-science-044-04",
            "chapterNo": 4,
            "title": "Principles of Inheritance and Variation"
          },
          {
            "id": "12-science-044-05",
            "chapterNo": 5,
            "title": "Molecular Basis of Inheritance"
          },
          {
            "id": "12-science-044-06",
            "chapterNo": 6,
            "title": "Evolution"
          },
          {
            "id": "12-science-044-07",
            "chapterNo": 7,
            "title": "Human Health and Diseases"
          },
          {
            "id": "12-science-044-08",
            "chapterNo": 8,
            "title": "Microbes in Human Welfare"
          },
          {
            "id": "12-science-044-09",
            "chapterNo": 9,
            "title": "Biotechnology: Principles and Processes"
          },
          {
            "id": "12-science-044-10",
            "chapterNo": 10,
            "title": "Biotechnology and its Applications"
          },
          {
            "id": "12-science-044-11",
            "chapterNo": 11,
            "title": "Organisms and Populations"
          },
          {
            "id": "12-science-044-12",
            "chapterNo": 12,
            "title": "Ecosystem"
          },
          {
            "id": "12-science-044-13",
            "chapterNo": 13,
            "title": "Biodiversity and Conservation"
          }
        ]
      },
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "12-science-041-01",
            "chapterNo": 1,
            "title": "Relations and Functions"
          },
          {
            "id": "12-science-041-02",
            "chapterNo": 2,
            "title": "Inverse Trigonometric Functions"
          },
          {
            "id": "12-science-041-03",
            "chapterNo": 3,
            "title": "Matrices"
          },
          {
            "id": "12-science-041-04",
            "chapterNo": 4,
            "title": "Determinants"
          },
          {
            "id": "12-science-041-05",
            "chapterNo": 5,
            "title": "Continuity and Differentiability"
          },
          {
            "id": "12-science-041-06",
            "chapterNo": 6,
            "title": "Applications of Derivatives"
          },
          {
            "id": "12-science-041-07",
            "chapterNo": 7,
            "title": "Integrals"
          },
          {
            "id": "12-science-041-08",
            "chapterNo": 8,
            "title": "Applications of the Integrals"
          },
          {
            "id": "12-science-041-09",
            "chapterNo": 9,
            "title": "Differential Equations"
          },
          {
            "id": "12-science-041-10",
            "chapterNo": 10,
            "title": "Vector Algebra"
          },
          {
            "id": "12-science-041-11",
            "chapterNo": 11,
            "title": "Three-dimensional Geometry"
          },
          {
            "id": "12-science-041-12",
            "chapterNo": 12,
            "title": "Linear Programming"
          },
          {
            "id": "12-science-041-13",
            "chapterNo": 13,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "083",
        "name": "Computer Science",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "12-science-083-01",
            "chapterNo": 1,
            "title": "Functions and Variable Scope"
          },
          {
            "id": "12-science-083-02",
            "chapterNo": 2,
            "title": "Exception Handling (try-except-finally)"
          },
          {
            "id": "12-science-083-03",
            "chapterNo": 3,
            "title": "Text File Handling"
          },
          {
            "id": "12-science-083-04",
            "chapterNo": 4,
            "title": "Binary File Handling (pickle)"
          },
          {
            "id": "12-science-083-05",
            "chapterNo": 5,
            "title": "CSV File Handling"
          },
          {
            "id": "12-science-083-06",
            "chapterNo": 6,
            "title": "Data Structure: Stack"
          },
          {
            "id": "12-science-083-07",
            "chapterNo": 7,
            "title": "Computer Networks and Web Services"
          },
          {
            "id": "12-science-083-08",
            "chapterNo": 8,
            "title": "Database Concepts, Relational Model and SQL"
          },
          {
            "id": "12-science-083-09",
            "chapterNo": 9,
            "title": "Interface of Python with an SQL Database"
          }
        ]
      },
      {
        "code": "046",
        "name": "Engineering Graphics",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "12-science-046-01",
            "chapterNo": 1,
            "title": "Isometric Projection of Solids"
          },
          {
            "id": "12-science-046-02",
            "chapterNo": 2,
            "title": "Machine Parts: Screw Threads, Bolts, Nuts and Washers"
          },
          {
            "id": "12-science-046-03",
            "chapterNo": 3,
            "title": "Free-Hand Sketches: Studs, Screws and Rivets"
          },
          {
            "id": "12-science-046-04",
            "chapterNo": 4,
            "title": "Assembly & Dis-Assembly: Bearings (Open & Bush)"
          },
          {
            "id": "12-science-046-05",
            "chapterNo": 5,
            "title": "Assembly & Dis-Assembly: Rod-Joints (Cotter Joints)"
          },
          {
            "id": "12-science-046-06",
            "chapterNo": 6,
            "title": "Assembly & Dis-Assembly: Tie-Rod (Turnbuckle) and Flange Pipe Joint"
          }
        ]
      },
      {
        "code": "064",
        "name": "Home Science",
        "accentColor": "#a87b8a",
        "chapters": [
          {
            "id": "12-science-064-01",
            "chapterNo": 1,
            "title": "Work, Livelihood and Career"
          },
          {
            "id": "12-science-064-02",
            "chapterNo": 2,
            "title": "Clinical Nutrition and Dietetics"
          },
          {
            "id": "12-science-064-03",
            "chapterNo": 3,
            "title": "Public Nutrition and Health"
          },
          {
            "id": "12-science-064-04",
            "chapterNo": 4,
            "title": "Food Processing and Technology"
          },
          {
            "id": "12-science-064-05",
            "chapterNo": 5,
            "title": "Food Quality and Food Safety"
          },
          {
            "id": "12-science-064-06",
            "chapterNo": 6,
            "title": "Early Childhood Care and Education"
          },
          {
            "id": "12-science-064-07",
            "chapterNo": 7,
            "title": "Management of Support Services, Institutions and Programmes"
          },
          {
            "id": "12-science-064-08",
            "chapterNo": 8,
            "title": "Design for Fabric and Apparel"
          },
          {
            "id": "12-science-064-09",
            "chapterNo": 9,
            "title": "Fashion Design and Merchandising"
          },
          {
            "id": "12-science-064-10",
            "chapterNo": 10,
            "title": "Care and Maintenance of Fabrics in Institutions"
          },
          {
            "id": "12-science-064-11",
            "chapterNo": 11,
            "title": "Hospitality Management"
          },
          {
            "id": "12-science-064-12",
            "chapterNo": 12,
            "title": "Consumer Education and Protection"
          },
          {
            "id": "12-science-064-13",
            "chapterNo": 13,
            "title": "Development Communication and Journalism"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "12-science-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen & Case-Based Passages)"
          },
          {
            "id": "12-science-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Notice, Invitation, Letter, Article & Report)"
          },
          {
            "id": "12-science-301-03",
            "chapterNo": 3,
            "title": "Flamingo, Lesson 1: The Last Lesson"
          },
          {
            "id": "12-science-301-04",
            "chapterNo": 4,
            "title": "Flamingo, Lesson 2: Lost Spring"
          },
          {
            "id": "12-science-301-05",
            "chapterNo": 5,
            "title": "Flamingo, Lesson 3: Deep Water"
          },
          {
            "id": "12-science-301-06",
            "chapterNo": 6,
            "title": "Flamingo, Lesson 4: The Rattrap"
          },
          {
            "id": "12-science-301-07",
            "chapterNo": 7,
            "title": "Flamingo, Lesson 5: Indigo"
          },
          {
            "id": "12-science-301-08",
            "chapterNo": 8,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-science-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-science-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-science-301-11",
            "chapterNo": 11,
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-science-301-12",
            "chapterNo": 12,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-science-301-13",
            "chapterNo": 13,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-science-301-14",
            "chapterNo": 14,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-science-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
          },
          {
            "id": "12-science-301-16",
            "chapterNo": 16,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-science-301-17",
            "chapterNo": 17,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-science-301-18",
            "chapterNo": 18,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-science-301-19",
            "chapterNo": 19,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-science-301-20",
            "chapterNo": 20,
            "title": "Vistas, Lesson 5: On the Face of It"
          },
          {
            "id": "12-science-301-21",
            "chapterNo": 21,
            "title": "Vistas, Lesson 6: Memories of Childhood"
          }
        ]
      },
      {
        "code": "065",
        "name": "Informatics Practices",
        "accentColor": "#7798a8",
        "chapters": [
          {
            "id": "12-science-065-01",
            "chapterNo": 1,
            "title": "Data Handling using Pandas (Series & DataFrames)"
          },
          {
            "id": "12-science-065-02",
            "chapterNo": 2,
            "title": "Data Visualization using Matplotlib"
          },
          {
            "id": "12-science-065-03",
            "chapterNo": 3,
            "title": "SQL Functions (Math, Text, Date & Aggregate)"
          },
          {
            "id": "12-science-065-04",
            "chapterNo": 4,
            "title": "SQL Grouping, Having, Order By & Joins"
          },
          {
            "id": "12-science-065-05",
            "chapterNo": 5,
            "title": "Introduction to Computer Networks & Internet"
          },
          {
            "id": "12-science-065-06",
            "chapterNo": 6,
            "title": "Societal Impacts, Cyber Laws & E-Waste Management"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "12-science-048-01",
            "chapterNo": 1,
            "title": "Management of Sporting Events"
          },
          {
            "id": "12-science-048-02",
            "chapterNo": 2,
            "title": "Children and Women in Sports"
          },
          {
            "id": "12-science-048-03",
            "chapterNo": 3,
            "title": "Yoga as Preventive Measure for Lifestyle Disease"
          },
          {
            "id": "12-science-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for CWSN"
          },
          {
            "id": "12-science-048-05",
            "chapterNo": 5,
            "title": "Sports and Nutrition"
          },
          {
            "id": "12-science-048-06",
            "chapterNo": 6,
            "title": "Test and Measurement in Sports"
          },
          {
            "id": "12-science-048-07",
            "chapterNo": 7,
            "title": "Physiology and Injuries in Sports"
          },
          {
            "id": "12-science-048-08",
            "chapterNo": 8,
            "title": "Biomechanics and Sports"
          },
          {
            "id": "12-science-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "12-science-048-10",
            "chapterNo": 10,
            "title": "Training in Sports"
          }
        ]
      }
    ]
  },
  {
    "classCode": "12",
    "stream": "commerce",
    "label": "Class 12 · Commerce",
    "subjects": [
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-commerce-041-01",
            "chapterNo": 1,
            "title": "Relations and Functions"
          },
          {
            "id": "12-commerce-041-02",
            "chapterNo": 2,
            "title": "Inverse Trigonometric Functions"
          },
          {
            "id": "12-commerce-041-03",
            "chapterNo": 3,
            "title": "Matrices"
          },
          {
            "id": "12-commerce-041-04",
            "chapterNo": 4,
            "title": "Determinants"
          },
          {
            "id": "12-commerce-041-05",
            "chapterNo": 5,
            "title": "Continuity and Differentiability"
          },
          {
            "id": "12-commerce-041-06",
            "chapterNo": 6,
            "title": "Applications of Derivatives"
          },
          {
            "id": "12-commerce-041-07",
            "chapterNo": 7,
            "title": "Integrals"
          },
          {
            "id": "12-commerce-041-08",
            "chapterNo": 8,
            "title": "Applications of the Integrals"
          },
          {
            "id": "12-commerce-041-09",
            "chapterNo": 9,
            "title": "Differential Equations"
          },
          {
            "id": "12-commerce-041-10",
            "chapterNo": 10,
            "title": "Vector Algebra"
          },
          {
            "id": "12-commerce-041-11",
            "chapterNo": 11,
            "title": "Three-dimensional Geometry"
          },
          {
            "id": "12-commerce-041-12",
            "chapterNo": 12,
            "title": "Linear Programming"
          },
          {
            "id": "12-commerce-041-13",
            "chapterNo": 13,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "055",
        "name": "Accountancy",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "12-commerce-055-01",
            "chapterNo": 1,
            "title": "Accounting for Partnership Firms: Fundamentals"
          },
          {
            "id": "12-commerce-055-02",
            "chapterNo": 2,
            "title": "Goodwill: Nature and Valuation"
          },
          {
            "id": "12-commerce-055-03",
            "chapterNo": 3,
            "title": "Change in Profit-Sharing Ratio"
          },
          {
            "id": "12-commerce-055-04",
            "chapterNo": 4,
            "title": "Admission of a Partner"
          },
          {
            "id": "12-commerce-055-05",
            "chapterNo": 5,
            "title": "Retirement and Death of a Partner"
          },
          {
            "id": "12-commerce-055-06",
            "chapterNo": 6,
            "title": "Dissolution of a Partnership Firm"
          },
          {
            "id": "12-commerce-055-07",
            "chapterNo": 7,
            "title": "Accounting for Share Capital"
          },
          {
            "id": "12-commerce-055-08",
            "chapterNo": 8,
            "title": "Accounting for Debentures (Issue & Terms of Redemption)"
          },
          {
            "id": "12-commerce-055-09",
            "chapterNo": 9,
            "title": "Financial Statements of a Company"
          },
          {
            "id": "12-commerce-055-10",
            "chapterNo": 10,
            "title": "Tools for Financial Statement Analysis (Comparative & Common-Size)"
          },
          {
            "id": "12-commerce-055-11",
            "chapterNo": 11,
            "title": "Accounting Ratios"
          },
          {
            "id": "12-commerce-055-12",
            "chapterNo": 12,
            "title": "Cash Flow Statement"
          }
        ]
      },
      {
        "code": "054",
        "name": "Business Studies",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "12-commerce-054-01",
            "chapterNo": 1,
            "title": "Nature and Significance of Management"
          },
          {
            "id": "12-commerce-054-02",
            "chapterNo": 2,
            "title": "Principles of Management"
          },
          {
            "id": "12-commerce-054-03",
            "chapterNo": 3,
            "title": "Business Environment"
          },
          {
            "id": "12-commerce-054-04",
            "chapterNo": 4,
            "title": "Planning"
          },
          {
            "id": "12-commerce-054-05",
            "chapterNo": 5,
            "title": "Organising"
          },
          {
            "id": "12-commerce-054-06",
            "chapterNo": 6,
            "title": "Staffing"
          },
          {
            "id": "12-commerce-054-07",
            "chapterNo": 7,
            "title": "Directing"
          },
          {
            "id": "12-commerce-054-08",
            "chapterNo": 8,
            "title": "Controlling"
          },
          {
            "id": "12-commerce-054-09",
            "chapterNo": 9,
            "title": "Financial Management"
          },
          {
            "id": "12-commerce-054-10",
            "chapterNo": 10,
            "title": "Financial Markets"
          },
          {
            "id": "12-commerce-054-11",
            "chapterNo": 11,
            "title": "Marketing Management"
          },
          {
            "id": "12-commerce-054-12",
            "chapterNo": 12,
            "title": "Consumer Protection"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "12-commerce-030-01",
            "chapterNo": 1,
            "title": "National Income and Related Aggregates"
          },
          {
            "id": "12-commerce-030-02",
            "chapterNo": 2,
            "title": "Money and Banking"
          },
          {
            "id": "12-commerce-030-03",
            "chapterNo": 3,
            "title": "Determination of Income and Employment"
          },
          {
            "id": "12-commerce-030-04",
            "chapterNo": 4,
            "title": "Government Budget and the Economy"
          },
          {
            "id": "12-commerce-030-05",
            "chapterNo": 5,
            "title": "Balance of Payments"
          },
          {
            "id": "12-commerce-030-06",
            "chapterNo": 6,
            "title": "Indian Economy (1947–1990) & Five Year Plans"
          },
          {
            "id": "12-commerce-030-07",
            "chapterNo": 7,
            "title": "Economic Reforms since 1991 (LPG & GST)"
          },
          {
            "id": "12-commerce-030-08",
            "chapterNo": 8,
            "title": "Human Capital Formation in India"
          },
          {
            "id": "12-commerce-030-09",
            "chapterNo": 9,
            "title": "Rural Development"
          },
          {
            "id": "12-commerce-030-10",
            "chapterNo": 10,
            "title": "Employment & Sustainable Economic Development"
          },
          {
            "id": "12-commerce-030-11",
            "chapterNo": 11,
            "title": "Comparative Development Experiences (India, Pakistan & China)"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "12-commerce-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen & Case-Based Passages)"
          },
          {
            "id": "12-commerce-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Notice, Invitation, Letter, Article & Report)"
          },
          {
            "id": "12-commerce-301-03",
            "chapterNo": 3,
            "title": "Flamingo, Lesson 1: The Last Lesson"
          },
          {
            "id": "12-commerce-301-04",
            "chapterNo": 4,
            "title": "Flamingo, Lesson 2: Lost Spring"
          },
          {
            "id": "12-commerce-301-05",
            "chapterNo": 5,
            "title": "Flamingo, Lesson 3: Deep Water"
          },
          {
            "id": "12-commerce-301-06",
            "chapterNo": 6,
            "title": "Flamingo, Lesson 4: The Rattrap"
          },
          {
            "id": "12-commerce-301-07",
            "chapterNo": 7,
            "title": "Flamingo, Lesson 5: Indigo"
          },
          {
            "id": "12-commerce-301-08",
            "chapterNo": 8,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-commerce-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-commerce-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-commerce-301-11",
            "chapterNo": 11,
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-commerce-301-12",
            "chapterNo": 12,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-commerce-301-13",
            "chapterNo": 13,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-commerce-301-14",
            "chapterNo": 14,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-commerce-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
          },
          {
            "id": "12-commerce-301-16",
            "chapterNo": 16,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-commerce-301-17",
            "chapterNo": 17,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-commerce-301-18",
            "chapterNo": 18,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-commerce-301-19",
            "chapterNo": 19,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-commerce-301-20",
            "chapterNo": 20,
            "title": "Vistas, Lesson 5: On the Face of It"
          },
          {
            "id": "12-commerce-301-21",
            "chapterNo": 21,
            "title": "Vistas, Lesson 6: Memories of Childhood"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi (Elective)",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "12-commerce-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध एवं अप्रत्याशित विषयों पर रचनात्मक लेखन"
          },
          {
            "id": "12-commerce-002-02",
            "chapterNo": 2,
            "title": "अभिव्यक्ति और माध्यम: विभिन्न माध्यमों के लिए लेखन एवं पत्रकारीय लेखन"
          },
          {
            "id": "12-commerce-002-03",
            "chapterNo": 3,
            "title": "अभिव्यक्ति और माध्यम: विशेष लेखन, कविता, नाटक एवं कहानी लेखन"
          },
          {
            "id": "12-commerce-002-04",
            "chapterNo": 4,
            "title": "अंतरा भाग-2, काव्य 1: देवसेना का गीत / कार्नेलिया का गीत (जयशंकर प्रसाद)"
          },
          {
            "id": "12-commerce-002-05",
            "chapterNo": 5,
            "title": "अंतरा भाग-2, काव्य 2: सरोज स्मृति (सूर्यकांत त्रिपाठी 'निराला')"
          },
          {
            "id": "12-commerce-002-06",
            "chapterNo": 6,
            "title": "अंतरा भाग-2, काव्य 3: यह दीप अकेला / मैंने देखा, एक बूँद (अज्ञेय)"
          },
          {
            "id": "12-commerce-002-07",
            "chapterNo": 7,
            "title": "अंतरा भाग-2, काव्य 4: बनारस / दिशा (केदारनाथ सिंह)"
          },
          {
            "id": "12-commerce-002-08",
            "chapterNo": 8,
            "title": "अंतरा भाग-2, काव्य 5: वसंत आया / तोड़ो (रघुवीर सहाय)"
          },
          {
            "id": "12-commerce-002-09",
            "chapterNo": 9,
            "title": "अंतरा भाग-2, काव्य 6: भरत-राम का प्रेम, पद (तुलसीदास)"
          },
          {
            "id": "12-commerce-002-10",
            "chapterNo": 10,
            "title": "अंतरा भाग-2, काव्य 7: बारहमासा (मलिक मुहम्मद जायसी)"
          },
          {
            "id": "12-commerce-002-11",
            "chapterNo": 11,
            "title": "अंतरा भाग-2, काव्य 8: पद (विद्यापति)"
          },
          {
            "id": "12-commerce-002-12",
            "chapterNo": 12,
            "title": "अंतरा भाग-2, काव्य 9: कवित्त (घनानंद)"
          },
          {
            "id": "12-commerce-002-13",
            "chapterNo": 13,
            "title": "अंतरा भाग-2, गद्य 1: प्रेमघन की छाया स्मृति (रामचंद्र शुक्ल)"
          },
          {
            "id": "12-commerce-002-14",
            "chapterNo": 14,
            "title": "अंतरा भाग-2, गद्य 2: सुमिरिनी के मनके (पं. चंद्रधर शर्मा गुलेरी)"
          },
          {
            "id": "12-commerce-002-15",
            "chapterNo": 15,
            "title": "अंतरा भाग-2, गद्य 3: संवदिया (फणीश्वरनाथ 'रेणु')"
          },
          {
            "id": "12-commerce-002-16",
            "chapterNo": 16,
            "title": "अंतरा भाग-2, गद्य 4: गांधी, नेहरू और यास्सेर अराफ़ात (भीष्म साहनी)"
          },
          {
            "id": "12-commerce-002-17",
            "chapterNo": 17,
            "title": "अंतरा भाग-2, गद्य 5: शेर, पहचान, चार हाथ, साझा (असगर वजाहत)"
          },
          {
            "id": "12-commerce-002-18",
            "chapterNo": 18,
            "title": "अंतरा भाग-2, गद्य 6: जहाँ कोई वापसी नहीं (निर्मल वर्मा)"
          },
          {
            "id": "12-commerce-002-19",
            "chapterNo": 19,
            "title": "अंतरा भाग-2, गद्य 7: दूसरा देवदास (ममता कालिया)"
          },
          {
            "id": "12-commerce-002-20",
            "chapterNo": 20,
            "title": "अंतरा भाग-2, गद्य 8: कुटज (हजारी प्रसाद द्विवेदी)"
          },
          {
            "id": "12-commerce-002-21",
            "chapterNo": 21,
            "title": "अंतराल भाग-2, पाठ 1: सूरदास की झोंपड़ी (प्रेमचंद)"
          },
          {
            "id": "12-commerce-002-22",
            "chapterNo": 22,
            "title": "अंतराल भाग-2, पाठ 2: बिस्कोहर की माटी (विश्वनाथ त्रिपाठी)"
          },
          {
            "id": "12-commerce-002-23",
            "chapterNo": 23,
            "title": "अंतराल भाग-2, पाठ 3: अपना मालवा — खाऊ-उजाड़ू सभ्यता में (प्रभाष जोशी)"
          }
        ]
      },
      {
        "code": "065",
        "name": "Informatics Practices",
        "accentColor": "#7798a8",
        "chapters": [
          {
            "id": "12-commerce-065-01",
            "chapterNo": 1,
            "title": "Data Handling using Pandas (Series & DataFrames)"
          },
          {
            "id": "12-commerce-065-02",
            "chapterNo": 2,
            "title": "Data Visualization using Matplotlib"
          },
          {
            "id": "12-commerce-065-03",
            "chapterNo": 3,
            "title": "SQL Functions (Math, Text, Date & Aggregate)"
          },
          {
            "id": "12-commerce-065-04",
            "chapterNo": 4,
            "title": "SQL Grouping, Having, Order By & Joins"
          },
          {
            "id": "12-commerce-065-05",
            "chapterNo": 5,
            "title": "Introduction to Computer Networks & Internet"
          },
          {
            "id": "12-commerce-065-06",
            "chapterNo": 6,
            "title": "Societal Impacts, Cyber Laws & E-Waste Management"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "12-commerce-048-01",
            "chapterNo": 1,
            "title": "Management of Sporting Events"
          },
          {
            "id": "12-commerce-048-02",
            "chapterNo": 2,
            "title": "Children and Women in Sports"
          },
          {
            "id": "12-commerce-048-03",
            "chapterNo": 3,
            "title": "Yoga as Preventive Measure for Lifestyle Disease"
          },
          {
            "id": "12-commerce-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for CWSN"
          },
          {
            "id": "12-commerce-048-05",
            "chapterNo": 5,
            "title": "Sports and Nutrition"
          },
          {
            "id": "12-commerce-048-06",
            "chapterNo": 6,
            "title": "Test and Measurement in Sports"
          },
          {
            "id": "12-commerce-048-07",
            "chapterNo": 7,
            "title": "Physiology and Injuries in Sports"
          },
          {
            "id": "12-commerce-048-08",
            "chapterNo": 8,
            "title": "Biomechanics and Sports"
          },
          {
            "id": "12-commerce-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "12-commerce-048-10",
            "chapterNo": 10,
            "title": "Training in Sports"
          }
        ]
      }
    ]
  },
  {
    "classCode": "12",
    "stream": "humanities",
    "label": "Class 12 · Humanities",
    "subjects": [
      {
        "code": "029",
        "name": "Geography",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "12-humanities-029-01",
            "chapterNo": 1,
            "title": "Human Geography: Nature and Scope"
          },
          {
            "id": "12-humanities-029-02",
            "chapterNo": 2,
            "title": "The World Population: Distribution, Density and Growth"
          },
          {
            "id": "12-humanities-029-03",
            "chapterNo": 3,
            "title": "Human Development"
          },
          {
            "id": "12-humanities-029-04",
            "chapterNo": 4,
            "title": "Primary Activities"
          },
          {
            "id": "12-humanities-029-05",
            "chapterNo": 5,
            "title": "Secondary Activities"
          },
          {
            "id": "12-humanities-029-06",
            "chapterNo": 6,
            "title": "Tertiary and Quaternary Activities"
          },
          {
            "id": "12-humanities-029-07",
            "chapterNo": 7,
            "title": "Transport, Communication and Trade"
          },
          {
            "id": "12-humanities-029-08",
            "chapterNo": 8,
            "title": "International Trade (World)"
          },
          {
            "id": "12-humanities-029-09",
            "chapterNo": 9,
            "title": "Population: Distribution, Density, Growth and Composition"
          },
          {
            "id": "12-humanities-029-10",
            "chapterNo": 10,
            "title": "Human Settlements (India)"
          },
          {
            "id": "12-humanities-029-11",
            "chapterNo": 11,
            "title": "Land Resources and Agriculture"
          },
          {
            "id": "12-humanities-029-12",
            "chapterNo": 12,
            "title": "Water Resources"
          },
          {
            "id": "12-humanities-029-13",
            "chapterNo": 13,
            "title": "Mineral and Energy Resources"
          },
          {
            "id": "12-humanities-029-14",
            "chapterNo": 14,
            "title": "Planning and Sustainable Development in Indian Context"
          },
          {
            "id": "12-humanities-029-15",
            "chapterNo": 15,
            "title": "Transport and Communication (India)"
          },
          {
            "id": "12-humanities-029-16",
            "chapterNo": 16,
            "title": "International Trade (India)"
          },
          {
            "id": "12-humanities-029-17",
            "chapterNo": 17,
            "title": "Geographical Perspective on Selected Issues and Problems"
          },
          {
            "id": "12-humanities-029-18",
            "chapterNo": 18,
            "title": "Practical: Data – Its Source and Compilation"
          },
          {
            "id": "12-humanities-029-19",
            "chapterNo": 19,
            "title": "Practical: Data Processing"
          },
          {
            "id": "12-humanities-029-20",
            "chapterNo": 20,
            "title": "Practical: Graphical Representation of Data"
          },
          {
            "id": "12-humanities-029-21",
            "chapterNo": 21,
            "title": "Practical: Spatial Information Technology"
          }
        ]
      },
      {
        "code": "027",
        "name": "History",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-humanities-027-01",
            "chapterNo": 1,
            "title": "Bricks, Beads and Bones: The Harappan Civilisation"
          },
          {
            "id": "12-humanities-027-02",
            "chapterNo": 2,
            "title": "Kings, Farmers and Towns: Early States and Economies"
          },
          {
            "id": "12-humanities-027-03",
            "chapterNo": 3,
            "title": "Kinship, Caste and Class: Early Societies"
          },
          {
            "id": "12-humanities-027-04",
            "chapterNo": 4,
            "title": "Thinkers, Beliefs and Buildings: Cultural Developments"
          },
          {
            "id": "12-humanities-027-05",
            "chapterNo": 5,
            "title": "Through the Eyes of Travellers: Perceptions of Society"
          },
          {
            "id": "12-humanities-027-06",
            "chapterNo": 6,
            "title": "The Bhakti-Sufi Traditions: Religious Beliefs and Devotional Texts"
          },
          {
            "id": "12-humanities-027-07",
            "chapterNo": 7,
            "title": "An Imperial Capital: Vijayanagara"
          },
          {
            "id": "12-humanities-027-08",
            "chapterNo": 8,
            "title": "Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire"
          },
          {
            "id": "12-humanities-027-09",
            "chapterNo": 9,
            "title": "Colonialism and the Countryside: Exploring Official Archives"
          },
          {
            "id": "12-humanities-027-10",
            "chapterNo": 10,
            "title": "Rebels and the Raj: The Revolt of 1857 and Its Representations"
          },
          {
            "id": "12-humanities-027-11",
            "chapterNo": 11,
            "title": "Mahatma Gandhi and the Nationalist Movement: Civil Disobedience and Beyond"
          },
          {
            "id": "12-humanities-027-12",
            "chapterNo": 12,
            "title": "Framing the Constitution: The Beginning of a New Era"
          }
        ]
      },
      {
        "code": "028",
        "name": "Political Science",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "12-humanities-028-01",
            "chapterNo": 1,
            "title": "The End of Bipolarity"
          },
          {
            "id": "12-humanities-028-02",
            "chapterNo": 2,
            "title": "Contemporary Centres of Power"
          },
          {
            "id": "12-humanities-028-03",
            "chapterNo": 3,
            "title": "Contemporary South Asia"
          },
          {
            "id": "12-humanities-028-04",
            "chapterNo": 4,
            "title": "International Organisations"
          },
          {
            "id": "12-humanities-028-05",
            "chapterNo": 5,
            "title": "Security in the Contemporary World"
          },
          {
            "id": "12-humanities-028-06",
            "chapterNo": 6,
            "title": "Environment and Natural Resources"
          },
          {
            "id": "12-humanities-028-07",
            "chapterNo": 7,
            "title": "Globalisation"
          },
          {
            "id": "12-humanities-028-08",
            "chapterNo": 8,
            "title": "Challenges of Nation-Building"
          },
          {
            "id": "12-humanities-028-09",
            "chapterNo": 9,
            "title": "Era of One-Party Dominance"
          },
          {
            "id": "12-humanities-028-10",
            "chapterNo": 10,
            "title": "Politics of Planned Development"
          },
          {
            "id": "12-humanities-028-11",
            "chapterNo": 11,
            "title": "India’s External Relations"
          },
          {
            "id": "12-humanities-028-12",
            "chapterNo": 12,
            "title": "Challenges to and Restoration of the Congress System"
          },
          {
            "id": "12-humanities-028-13",
            "chapterNo": 13,
            "title": "The Crisis of Democratic Order"
          },
          {
            "id": "12-humanities-028-14",
            "chapterNo": 14,
            "title": "Regional Aspirations"
          },
          {
            "id": "12-humanities-028-15",
            "chapterNo": 15,
            "title": "Recent Developments in Indian Politics"
          }
        ]
      },
      {
        "code": "039",
        "name": "Sociology",
        "accentColor": "#a87b8a",
        "chapters": [
          {
            "id": "12-humanities-039-01",
            "chapterNo": 1,
            "title": "Introducing Indian Society (Non-evaluative)"
          },
          {
            "id": "12-humanities-039-02",
            "chapterNo": 2,
            "title": "The Demographic Structure of the Indian Society"
          },
          {
            "id": "12-humanities-039-03",
            "chapterNo": 3,
            "title": "Social Institutions: Continuity and Change"
          },
          {
            "id": "12-humanities-039-04",
            "chapterNo": 4,
            "title": "Patterns of Social Inequality and Exclusion"
          },
          {
            "id": "12-humanities-039-05",
            "chapterNo": 5,
            "title": "The Challenges of Cultural Diversity"
          },
          {
            "id": "12-humanities-039-06",
            "chapterNo": 6,
            "title": "Structural Change"
          },
          {
            "id": "12-humanities-039-07",
            "chapterNo": 7,
            "title": "Cultural Change"
          },
          {
            "id": "12-humanities-039-08",
            "chapterNo": 8,
            "title": "Change and Development in Rural Society"
          },
          {
            "id": "12-humanities-039-09",
            "chapterNo": 9,
            "title": "Change and Development in Industrial Society"
          },
          {
            "id": "12-humanities-039-10",
            "chapterNo": 10,
            "title": "Social Movements"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#6e8599",
        "chapters": [
          {
            "id": "12-humanities-030-01",
            "chapterNo": 1,
            "title": "National Income and Related Aggregates"
          },
          {
            "id": "12-humanities-030-02",
            "chapterNo": 2,
            "title": "Money and Banking"
          },
          {
            "id": "12-humanities-030-03",
            "chapterNo": 3,
            "title": "Determination of Income and Employment"
          },
          {
            "id": "12-humanities-030-04",
            "chapterNo": 4,
            "title": "Government Budget and the Economy"
          },
          {
            "id": "12-humanities-030-05",
            "chapterNo": 5,
            "title": "Balance of Payments"
          },
          {
            "id": "12-humanities-030-06",
            "chapterNo": 6,
            "title": "Indian Economy (1947–1990) & Five Year Plans"
          },
          {
            "id": "12-humanities-030-07",
            "chapterNo": 7,
            "title": "Economic Reforms since 1991 (LPG & GST)"
          },
          {
            "id": "12-humanities-030-08",
            "chapterNo": 8,
            "title": "Human Capital Formation in India"
          },
          {
            "id": "12-humanities-030-09",
            "chapterNo": 9,
            "title": "Rural Development"
          },
          {
            "id": "12-humanities-030-10",
            "chapterNo": 10,
            "title": "Employment & Sustainable Economic Development"
          },
          {
            "id": "12-humanities-030-11",
            "chapterNo": 11,
            "title": "Comparative Development Experiences (India, Pakistan & China)"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9c7b9e",
        "chapters": [
          {
            "id": "12-humanities-301-01",
            "chapterNo": 1,
            "title": "Reading Skills (Unseen & Case-Based Passages)"
          },
          {
            "id": "12-humanities-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills (Notice, Invitation, Letter, Article & Report)"
          },
          {
            "id": "12-humanities-301-03",
            "chapterNo": 3,
            "title": "Flamingo, Lesson 1: The Last Lesson"
          },
          {
            "id": "12-humanities-301-04",
            "chapterNo": 4,
            "title": "Flamingo, Lesson 2: Lost Spring"
          },
          {
            "id": "12-humanities-301-05",
            "chapterNo": 5,
            "title": "Flamingo, Lesson 3: Deep Water"
          },
          {
            "id": "12-humanities-301-06",
            "chapterNo": 6,
            "title": "Flamingo, Lesson 4: The Rattrap"
          },
          {
            "id": "12-humanities-301-07",
            "chapterNo": 7,
            "title": "Flamingo, Lesson 5: Indigo"
          },
          {
            "id": "12-humanities-301-08",
            "chapterNo": 8,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-humanities-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-humanities-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-humanities-301-11",
            "chapterNo": 11,
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-humanities-301-12",
            "chapterNo": 12,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-humanities-301-13",
            "chapterNo": 13,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-humanities-301-14",
            "chapterNo": 14,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-humanities-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
          },
          {
            "id": "12-humanities-301-16",
            "chapterNo": 16,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-humanities-301-17",
            "chapterNo": 17,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-humanities-301-18",
            "chapterNo": 18,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-humanities-301-19",
            "chapterNo": 19,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-humanities-301-20",
            "chapterNo": 20,
            "title": "Vistas, Lesson 5: On the Face of It"
          },
          {
            "id": "12-humanities-301-21",
            "chapterNo": 21,
            "title": "Vistas, Lesson 6: Memories of Childhood"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi (Elective)",
        "accentColor": "#b3835a",
        "chapters": [
          {
            "id": "12-humanities-002-01",
            "chapterNo": 1,
            "title": "अपठित बोध एवं अप्रत्याशित विषयों पर रचनात्मक लेखन"
          },
          {
            "id": "12-humanities-002-02",
            "chapterNo": 2,
            "title": "अभिव्यक्ति और माध्यम: विभिन्न माध्यमों के लिए लेखन एवं पत्रकारीय लेखन"
          },
          {
            "id": "12-humanities-002-03",
            "chapterNo": 3,
            "title": "अभिव्यक्ति और माध्यम: विशेष लेखन, कविता, नाटक एवं कहानी लेखन"
          },
          {
            "id": "12-humanities-002-04",
            "chapterNo": 4,
            "title": "अंतरा भाग-2, काव्य 1: देवसेना का गीत / कार्नेलिया का गीत (जयशंकर प्रसाद)"
          },
          {
            "id": "12-humanities-002-05",
            "chapterNo": 5,
            "title": "अंतरा भाग-2, काव्य 2: सरोज स्मृति (सूर्यकांत त्रिपाठी 'निराला')"
          },
          {
            "id": "12-humanities-002-06",
            "chapterNo": 6,
            "title": "अंतरा भाग-2, काव्य 3: यह दीप अकेला / मैंने देखा, एक बूँद (अज्ञेय)"
          },
          {
            "id": "12-humanities-002-07",
            "chapterNo": 7,
            "title": "अंतरा भाग-2, काव्य 4: बनारस / दिशा (केदारनाथ सिंह)"
          },
          {
            "id": "12-humanities-002-08",
            "chapterNo": 8,
            "title": "अंतरा भाग-2, काव्य 5: वसंत आया / तोड़ो (रघुवीर सहाय)"
          },
          {
            "id": "12-humanities-002-09",
            "chapterNo": 9,
            "title": "अंतरा भाग-2, काव्य 6: भरत-राम का प्रेम, पद (तुलसीदास)"
          },
          {
            "id": "12-humanities-002-10",
            "chapterNo": 10,
            "title": "अंतरा भाग-2, काव्य 7: बारहमासा (मलिक मुहम्मद जायसी)"
          },
          {
            "id": "12-humanities-002-11",
            "chapterNo": 11,
            "title": "अंतरा भाग-2, काव्य 8: पद (विद्यापति)"
          },
          {
            "id": "12-humanities-002-12",
            "chapterNo": 12,
            "title": "अंतरा भाग-2, काव्य 9: कवित्त (घनानंद)"
          },
          {
            "id": "12-humanities-002-13",
            "chapterNo": 13,
            "title": "अंतरा भाग-2, गद्य 1: प्रेमघन की छाया स्मृति (रामचंद्र शुक्ल)"
          },
          {
            "id": "12-humanities-002-14",
            "chapterNo": 14,
            "title": "अंतरा भाग-2, गद्य 2: सुमिरिनी के मनके (पं. चंद्रधर शर्मा गुलेरी)"
          },
          {
            "id": "12-humanities-002-15",
            "chapterNo": 15,
            "title": "अंतरा भाग-2, गद्य 3: संवदिया (फणीश्वरनाथ 'रेणु')"
          },
          {
            "id": "12-humanities-002-16",
            "chapterNo": 16,
            "title": "अंतरा भाग-2, गद्य 4: गांधी, नेहरू और यास्सेर अराफ़ात (भीष्म साहनी)"
          },
          {
            "id": "12-humanities-002-17",
            "chapterNo": 17,
            "title": "अंतरा भाग-2, गद्य 5: शेर, पहचान, चार हाथ, साझा (असगर वजाहत)"
          },
          {
            "id": "12-humanities-002-18",
            "chapterNo": 18,
            "title": "अंतरा भाग-2, गद्य 6: जहाँ कोई वापसी नहीं (निर्मल वर्मा)"
          },
          {
            "id": "12-humanities-002-19",
            "chapterNo": 19,
            "title": "अंतरा भाग-2, गद्य 7: दूसरा देवदास (ममता कालिया)"
          },
          {
            "id": "12-humanities-002-20",
            "chapterNo": 20,
            "title": "अंतरा भाग-2, गद्य 8: कुटज (हजारी प्रसाद द्विवेदी)"
          },
          {
            "id": "12-humanities-002-21",
            "chapterNo": 21,
            "title": "अंतराल भाग-2, पाठ 1: सूरदास की झोंपड़ी (प्रेमचंद)"
          },
          {
            "id": "12-humanities-002-22",
            "chapterNo": 22,
            "title": "अंतराल भाग-2, पाठ 2: बिस्कोहर की माटी (विश्वनाथ त्रिपाठी)"
          },
          {
            "id": "12-humanities-002-23",
            "chapterNo": 23,
            "title": "अंतराल भाग-2, पाठ 3: अपना मालवा — खाऊ-उजाड़ू सभ्यता में (प्रभाष जोशी)"
          }
        ]
      },
      {
        "code": "048",
        "name": "Physical Education",
        "accentColor": "#8c9169",
        "chapters": [
          {
            "id": "12-humanities-048-01",
            "chapterNo": 1,
            "title": "Management of Sporting Events"
          },
          {
            "id": "12-humanities-048-02",
            "chapterNo": 2,
            "title": "Children and Women in Sports"
          },
          {
            "id": "12-humanities-048-03",
            "chapterNo": 3,
            "title": "Yoga as Preventive Measure for Lifestyle Disease"
          },
          {
            "id": "12-humanities-048-04",
            "chapterNo": 4,
            "title": "Physical Education and Sports for CWSN"
          },
          {
            "id": "12-humanities-048-05",
            "chapterNo": 5,
            "title": "Sports and Nutrition"
          },
          {
            "id": "12-humanities-048-06",
            "chapterNo": 6,
            "title": "Test and Measurement in Sports"
          },
          {
            "id": "12-humanities-048-07",
            "chapterNo": 7,
            "title": "Physiology and Injuries in Sports"
          },
          {
            "id": "12-humanities-048-08",
            "chapterNo": 8,
            "title": "Biomechanics and Sports"
          },
          {
            "id": "12-humanities-048-09",
            "chapterNo": 9,
            "title": "Psychology and Sports"
          },
          {
            "id": "12-humanities-048-10",
            "chapterNo": 10,
            "title": "Training in Sports"
          }
        ]
      }
    ]
  }
];

export function getTrackSubjects(
  classCode: ClassCode | null,
  stream: StreamCode | null
): CatalogSubject[] {
  if (!classCode) return [];
  const effectiveStream: StreamCode =
    classCode === "9" || classCode === "10" ? "general" : (stream ?? "science");
  const track = CBSE_CATALOG.find(
    (item) => item.classCode === classCode && item.stream === effectiveStream
  );
  return track?.subjects ?? [];
}

export function getSubjectChaptersForSelection(
  classCode: ClassCode | null,
  stream: StreamCode | null,
  selectedSubjectCodes: string[]
): SyllabusChapter[] {
  const subjects = getTrackSubjects(classCode, stream);
  const allowed = new Set(selectedSubjectCodes);
  const effectiveStream: StreamCode =
    classCode === "9" || classCode === "10" ? "general" : (stream ?? "science");

  const result: SyllabusChapter[] = [];
  for (const subject of subjects) {
    if (allowed.size > 0 && !allowed.has(subject.code)) continue;
    for (const ch of subject.chapters) {
      result.push({
        id: ch.id,
        class_code: classCode!,
        stream: effectiveStream,
        subject_code: subject.code,
        subject_name: subject.name,
        chapter_no: ch.chapterNo,
        title: ch.title,
      });
    }
  }
  return result;
}
