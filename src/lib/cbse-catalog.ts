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
    "label": "Class 9 · CBSE",
    "subjects": [
      {
        "code": "041",
        "name": "Mathematics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "9-general-041-01",
            "chapterNo": 1,
            "title": "Brief History of Coordinate Geometry"
          },
          {
            "id": "9-general-041-02",
            "chapterNo": 2,
            "title": "Algebraic Expressions"
          },
          {
            "id": "9-general-041-03",
            "chapterNo": 3,
            "title": "Introduction to Rational Numbers"
          },
          {
            "id": "9-general-041-04",
            "chapterNo": 4,
            "title": "Revisiting Algebraic Identities"
          },
          {
            "id": "9-general-041-05",
            "chapterNo": 5,
            "title": "Practical Applications and Uses of Circles"
          },
          {
            "id": "9-general-041-06",
            "chapterNo": 6,
            "title": "Perimeter of Shapes"
          },
          {
            "id": "9-general-041-07",
            "chapterNo": 7,
            "title": "Concept of Probability and Randomness"
          },
          {
            "id": "9-general-041-08",
            "chapterNo": 8,
            "title": "Introduction to Sequences"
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
            "title": "Understanding Social Science"
          },
          {
            "id": "9-general-087-02",
            "chapterNo": 2,
            "title": "Shaping of the Earth’s Surface"
          },
          {
            "id": "9-general-087-03",
            "chapterNo": 3,
            "title": "Atmosphere and Climate"
          },
          {
            "id": "9-general-087-04",
            "chapterNo": 4,
            "title": "Early Humans and Beginning of Civilisation"
          },
          {
            "id": "9-general-087-05",
            "chapterNo": 5,
            "title": "State and Society (up to 1000 CE)"
          },
          {
            "id": "9-general-087-06",
            "chapterNo": 6,
            "title": "Democracy"
          },
          {
            "id": "9-general-087-07",
            "chapterNo": 7,
            "title": "Elections"
          },
          {
            "id": "9-general-087-08",
            "chapterNo": 8,
            "title": "Building Blocks in Economics"
          },
          {
            "id": "9-general-087-09",
            "chapterNo": 9,
            "title": "The Price Puzzle: What Drives the Market"
          }
        ]
      },
      {
        "code": "184",
        "name": "English",
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "9-general-184-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "9-general-184-02",
            "chapterNo": 2,
            "title": "Writing Skills and Grammar"
          },
          {
            "id": "9-general-184-03",
            "chapterNo": 3,
            "title": "Literature (Prose)"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "9-general-002-01",
            "chapterNo": 1,
            "title": "गंगा: गद्य खंड"
          },
          {
            "id": "9-general-002-02",
            "chapterNo": 2,
            "title": "गंगा: काव्य खंड"
          },
          {
            "id": "9-general-002-03",
            "chapterNo": 3,
            "title": "अपठित बोध"
          },
          {
            "id": "9-general-002-04",
            "chapterNo": 4,
            "title": "व्याकरण और रचनात्मक लेखन"
          }
        ]
      }
    ]
  },
  {
    "classCode": "10",
    "stream": "general",
    "label": "Class 10 · CBSE",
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
            "title": "Trigonometric Identities"
          },
          {
            "id": "10-general-041-10",
            "chapterNo": 10,
            "title": "Heights and Distances"
          },
          {
            "id": "10-general-041-11",
            "chapterNo": 11,
            "title": "Circles"
          },
          {
            "id": "10-general-041-12",
            "chapterNo": 12,
            "title": "Areas Related to Circles"
          },
          {
            "id": "10-general-041-13",
            "chapterNo": 13,
            "title": "Surface Areas and Volumes"
          },
          {
            "id": "10-general-041-14",
            "chapterNo": 14,
            "title": "Statistics"
          },
          {
            "id": "10-general-041-15",
            "chapterNo": 15,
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
            "title": "History: The Making of a Global World"
          },
          {
            "id": "10-general-087-04",
            "chapterNo": 4,
            "title": "History: The Age of Industrialisation"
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
            "title": "Geography: Lifelines of National Economy"
          },
          {
            "id": "10-general-087-13",
            "chapterNo": 13,
            "title": "Political Science: Power Sharing"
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
            "title": "Economics: Consumer Rights"
          }
        ]
      },
      {
        "code": "184",
        "name": "English Language and Literature",
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "10-general-184-01",
            "chapterNo": 1,
            "title": "Reading Skill"
          },
          {
            "id": "10-general-184-02",
            "chapterNo": 2,
            "title": "Writing Skill"
          },
          {
            "id": "10-general-184-03",
            "chapterNo": 3,
            "title": "Grammar"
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
            "title": "First Flight, Poem 1: Dust of Snow"
          },
          {
            "id": "10-general-184-10",
            "chapterNo": 10,
            "title": "First Flight, Poem 2: Fire and Ice"
          },
          {
            "id": "10-general-184-11",
            "chapterNo": 11,
            "title": "First Flight, Poem 3: A Tiger in the Zoo"
          },
          {
            "id": "10-general-184-12",
            "chapterNo": 12,
            "title": "First Flight, Poem 4: How to Tell Wild Animals"
          },
          {
            "id": "10-general-184-13",
            "chapterNo": 13,
            "title": "First Flight, Poem 5: The Ball Poem"
          },
          {
            "id": "10-general-184-14",
            "chapterNo": 14,
            "title": "Footprints Without Feet, Ch 1: A Triumph of Surgery"
          },
          {
            "id": "10-general-184-15",
            "chapterNo": 15,
            "title": "Footprints Without Feet, Ch 2: The Thief’s Story"
          },
          {
            "id": "10-general-184-16",
            "chapterNo": 16,
            "title": "Footprints Without Feet, Ch 3: The Midnight Visitor"
          },
          {
            "id": "10-general-184-17",
            "chapterNo": 17,
            "title": "Footprints Without Feet, Ch 4: A Question of Trust"
          },
          {
            "id": "10-general-184-18",
            "chapterNo": 18,
            "title": "Footprints Without Feet, Ch 5: Footprints Without Feet"
          }
        ]
      },
      {
        "code": "002",
        "name": "Hindi",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "10-general-002-01",
            "chapterNo": 1,
            "title": "क्षितिज भाग 2: काव्य खंड"
          },
          {
            "id": "10-general-002-02",
            "chapterNo": 2,
            "title": "क्षितिज भाग 2: गद्य खंड"
          },
          {
            "id": "10-general-002-03",
            "chapterNo": 3,
            "title": "अपठित बोध"
          },
          {
            "id": "10-general-002-04",
            "chapterNo": 4,
            "title": "व्याकरण एवं रचनात्मक लेखन"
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
            "title": "Chemical Thermodynamics"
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
        "accentColor": "#c89b54",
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
            "title": "Structural Organisation in Animals"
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
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "11-science-041-01",
            "chapterNo": 1,
            "title": "Sets"
          },
          {
            "id": "11-science-041-02",
            "chapterNo": 2,
            "title": "Relations & Functions"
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
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "11-science-083-01",
            "chapterNo": 1,
            "title": "Computer Systems and Organisation"
          },
          {
            "id": "11-science-083-02",
            "chapterNo": 2,
            "title": "Computational Thinking and Programming"
          },
          {
            "id": "11-science-083-03",
            "chapterNo": 3,
            "title": "Society, Law and Ethics"
          }
        ]
      },
      {
        "code": "046",
        "name": "Engineering Graphics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-science-046-01",
            "chapterNo": 1,
            "title": "Introduction"
          },
          {
            "id": "11-science-046-02",
            "chapterNo": 2,
            "title": "Construction of Lines and Angles"
          },
          {
            "id": "11-science-046-03",
            "chapterNo": 3,
            "title": "Construction of Circles and Polygons"
          },
          {
            "id": "11-science-046-04",
            "chapterNo": 4,
            "title": "Engineering Curves"
          },
          {
            "id": "11-science-046-05",
            "chapterNo": 5,
            "title": "Section of Solids"
          },
          {
            "id": "11-science-046-06",
            "chapterNo": 6,
            "title": "Orthographic Projections"
          }
        ]
      },
      {
        "code": "064",
        "name": "Home Science",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "11-science-064-01",
            "chapterNo": 1,
            "title": "Understanding Oneself: Adolescence"
          },
          {
            "id": "11-science-064-02",
            "chapterNo": 2,
            "title": "Food, Nutrition, Health and Fitness"
          },
          {
            "id": "11-science-064-03",
            "chapterNo": 3,
            "title": "Management of Resources"
          },
          {
            "id": "11-science-064-04",
            "chapterNo": 4,
            "title": "Fabric Around Us"
          },
          {
            "id": "11-science-064-05",
            "chapterNo": 5,
            "title": "Media and Communication Technology"
          },
          {
            "id": "11-science-064-06",
            "chapterNo": 6,
            "title": "Understanding Family, Community and Society"
          },
          {
            "id": "11-science-064-07",
            "chapterNo": 7,
            "title": "Concerns and Needs in Diverse Contexts"
          },
          {
            "id": "11-science-064-08",
            "chapterNo": 8,
            "title": "Childhood"
          },
          {
            "id": "11-science-064-09",
            "chapterNo": 9,
            "title": "Nutrition, Health and Well-being"
          },
          {
            "id": "11-science-064-10",
            "chapterNo": 10,
            "title": "Our Apparel"
          },
          {
            "id": "11-science-064-11",
            "chapterNo": 11,
            "title": "Adulthood"
          },
          {
            "id": "11-science-064-12",
            "chapterNo": 12,
            "title": "Financial Management and Planning"
          },
          {
            "id": "11-science-064-13",
            "chapterNo": 13,
            "title": "Care and Maintenance of Fabrics"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "11-science-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "11-science-301-02",
            "chapterNo": 2,
            "title": "Writing Skills"
          },
          {
            "id": "11-science-301-03",
            "chapterNo": 3,
            "title": "Grammar"
          },
          {
            "id": "11-science-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-science-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-science-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-science-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-science-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-science-301-09",
            "chapterNo": 9,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-science-301-10",
            "chapterNo": 10,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-science-301-11",
            "chapterNo": 11,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-science-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-science-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-science-301-14",
            "chapterNo": 14,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-science-301-15",
            "chapterNo": 15,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-science-301-16",
            "chapterNo": 16,
            "title": "Hornbill, Poem 5: Father to Son"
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
          },
          {
            "id": "11-science-301-19",
            "chapterNo": 19,
            "title": "Hornbill, Lesson 6: Landscape of the Soul"
          },
          {
            "id": "11-science-301-20",
            "chapterNo": 20,
            "title": "Hornbill, Lesson 7: The Ailing Planet: the Green Movement's Role"
          },
          {
            "id": "11-science-301-21",
            "chapterNo": 21,
            "title": "Hornbill, Lesson 8: The Browning Version"
          },
          {
            "id": "11-science-301-22",
            "chapterNo": 22,
            "title": "Snapshots, Lesson 6: Ranga's Marriage"
          },
          {
            "id": "11-science-301-23",
            "chapterNo": 23,
            "title": "Snapshots, Lesson 7: Albert Einstein at School"
          },
          {
            "id": "11-science-301-24",
            "chapterNo": 24,
            "title": "Snapshots, Lesson 8: The Ghat of the Only World"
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
            "title": "Relations & Functions"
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
            "title": "Recording of Business Transactions"
          },
          {
            "id": "11-commerce-055-05",
            "chapterNo": 5,
            "title": "Special Purpose Books"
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
            "title": "Financial Statements"
          },
          {
            "id": "11-commerce-055-10",
            "chapterNo": 10,
            "title": "Incomplete Records"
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
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "11-commerce-030-01",
            "chapterNo": 1,
            "title": "Introduction"
          },
          {
            "id": "11-commerce-030-02",
            "chapterNo": 2,
            "title": "Collection of Data"
          },
          {
            "id": "11-commerce-030-03",
            "chapterNo": 3,
            "title": "Organisation of Data"
          },
          {
            "id": "11-commerce-030-04",
            "chapterNo": 4,
            "title": "Presentation of Data"
          },
          {
            "id": "11-commerce-030-05",
            "chapterNo": 5,
            "title": "Statistical Tools and Interpretation"
          },
          {
            "id": "11-commerce-030-06",
            "chapterNo": 6,
            "title": "Introduction to Microeconomics"
          },
          {
            "id": "11-commerce-030-07",
            "chapterNo": 7,
            "title": "Consumer’s Equilibrium and Demand"
          },
          {
            "id": "11-commerce-030-08",
            "chapterNo": 8,
            "title": "Producer Behaviour and Supply"
          },
          {
            "id": "11-commerce-030-09",
            "chapterNo": 9,
            "title": "Perfect Competition: Price Determination"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "11-commerce-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "11-commerce-301-02",
            "chapterNo": 2,
            "title": "Writing Skills"
          },
          {
            "id": "11-commerce-301-03",
            "chapterNo": 3,
            "title": "Grammar"
          },
          {
            "id": "11-commerce-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-commerce-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-commerce-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-commerce-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-commerce-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-commerce-301-09",
            "chapterNo": 9,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-commerce-301-10",
            "chapterNo": 10,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-commerce-301-11",
            "chapterNo": 11,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-commerce-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-commerce-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-commerce-301-14",
            "chapterNo": 14,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-commerce-301-15",
            "chapterNo": 15,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-commerce-301-16",
            "chapterNo": 16,
            "title": "Hornbill, Poem 5: Father to Son"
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
          },
          {
            "id": "11-commerce-301-19",
            "chapterNo": 19,
            "title": "Hornbill, Lesson 6: Landscape of the Soul"
          },
          {
            "id": "11-commerce-301-20",
            "chapterNo": 20,
            "title": "Hornbill, Lesson 7: The Ailing Planet: the Green Movement's Role"
          },
          {
            "id": "11-commerce-301-21",
            "chapterNo": 21,
            "title": "Hornbill, Lesson 8: The Browning Version"
          },
          {
            "id": "11-commerce-301-22",
            "chapterNo": 22,
            "title": "Snapshots, Lesson 6: Ranga's Marriage"
          },
          {
            "id": "11-commerce-301-23",
            "chapterNo": 23,
            "title": "Snapshots, Lesson 7: Albert Einstein at School"
          },
          {
            "id": "11-commerce-301-24",
            "chapterNo": 24,
            "title": "Snapshots, Lesson 8: The Ghat of the Only World"
          }
        ]
      },
      {
        "code": "302",
        "name": "Hindi (Elective)",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-commerce-302-01",
            "chapterNo": 1,
            "title": "अंतरा भाग-1: गद्य खंड"
          },
          {
            "id": "11-commerce-302-02",
            "chapterNo": 2,
            "title": "अंतरा भाग-1: काव्य खंड"
          },
          {
            "id": "11-commerce-302-03",
            "chapterNo": 3,
            "title": "अंतराल भाग-1"
          },
          {
            "id": "11-commerce-302-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम, इकाई 1: जनसंचार माध्यम और लेखन"
          },
          {
            "id": "11-commerce-302-05",
            "chapterNo": 5,
            "title": "अभिव्यक्ति और माध्यम, इकाई 2: सृजनात्मक लेखन"
          },
          {
            "id": "11-commerce-302-06",
            "chapterNo": 6,
            "title": "अभिव्यक्ति और माध्यम, इकाई 3: व्यावहारिक लेखन"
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
        "accentColor": "#c96a4b",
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
            "title": "Atmospheric Circulation and Weather Systems"
          },
          {
            "id": "11-humanities-029-10",
            "chapterNo": 10,
            "title": "Water in the Atmosphere"
          },
          {
            "id": "11-humanities-029-11",
            "chapterNo": 11,
            "title": "World Climate and Climate Change"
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
            "title": "Biodiversity and Conservation"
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
            "title": "Soils"
          },
          {
            "id": "11-humanities-029-21",
            "chapterNo": 21,
            "title": "Natural Hazards and Disasters"
          },
          {
            "id": "11-humanities-029-22",
            "chapterNo": 22,
            "title": "Introduction to Maps"
          },
          {
            "id": "11-humanities-029-23",
            "chapterNo": 23,
            "title": "Map Scale"
          },
          {
            "id": "11-humanities-029-24",
            "chapterNo": 24,
            "title": "Latitude, Longitude and Time"
          },
          {
            "id": "11-humanities-029-25",
            "chapterNo": 25,
            "title": "Map Projections"
          },
          {
            "id": "11-humanities-029-26",
            "chapterNo": 26,
            "title": "Topographical Maps"
          },
          {
            "id": "11-humanities-029-27",
            "chapterNo": 27,
            "title": "Introduction to Remote Sensing"
          }
        ]
      },
      {
        "code": "027",
        "name": "History",
        "accentColor": "#7d9b76",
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
            "title": "Nationalism"
          },
          {
            "id": "11-humanities-028-17",
            "chapterNo": 17,
            "title": "Secularism"
          }
        ]
      },
      {
        "code": "039",
        "name": "Sociology",
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "11-humanities-039-01",
            "chapterNo": 1,
            "title": "Sociology and Society"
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
            "title": "Culture and Socialisation"
          },
          {
            "id": "11-humanities-039-05",
            "chapterNo": 5,
            "title": "Doing Sociology: Research Methods"
          },
          {
            "id": "11-humanities-039-06",
            "chapterNo": 6,
            "title": "Social Structure, Stratification and Social Processes"
          },
          {
            "id": "11-humanities-039-07",
            "chapterNo": 7,
            "title": "Social Change and Social Order in Rural and Urban Society"
          },
          {
            "id": "11-humanities-039-08",
            "chapterNo": 8,
            "title": "Introducing Western Sociologists"
          },
          {
            "id": "11-humanities-039-09",
            "chapterNo": 9,
            "title": "Indian Sociologists"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "11-humanities-030-01",
            "chapterNo": 1,
            "title": "Introduction"
          },
          {
            "id": "11-humanities-030-02",
            "chapterNo": 2,
            "title": "Collection of Data"
          },
          {
            "id": "11-humanities-030-03",
            "chapterNo": 3,
            "title": "Organisation of Data"
          },
          {
            "id": "11-humanities-030-04",
            "chapterNo": 4,
            "title": "Presentation of Data"
          },
          {
            "id": "11-humanities-030-05",
            "chapterNo": 5,
            "title": "Statistical Tools and Interpretation"
          },
          {
            "id": "11-humanities-030-06",
            "chapterNo": 6,
            "title": "Introduction to Microeconomics"
          },
          {
            "id": "11-humanities-030-07",
            "chapterNo": 7,
            "title": "Consumer’s Equilibrium and Demand"
          },
          {
            "id": "11-humanities-030-08",
            "chapterNo": 8,
            "title": "Producer Behaviour and Supply"
          },
          {
            "id": "11-humanities-030-09",
            "chapterNo": 9,
            "title": "Perfect Competition: Price Determination"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "11-humanities-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "11-humanities-301-02",
            "chapterNo": 2,
            "title": "Writing Skills"
          },
          {
            "id": "11-humanities-301-03",
            "chapterNo": 3,
            "title": "Grammar"
          },
          {
            "id": "11-humanities-301-04",
            "chapterNo": 4,
            "title": "Hornbill, Lesson 1: The Portrait of a Lady"
          },
          {
            "id": "11-humanities-301-05",
            "chapterNo": 5,
            "title": "Hornbill, Poem 1: A Photograph"
          },
          {
            "id": "11-humanities-301-06",
            "chapterNo": 6,
            "title": "Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together"
          },
          {
            "id": "11-humanities-301-07",
            "chapterNo": 7,
            "title": "Hornbill, Lesson 3: Discovering Tut: The Saga Continues"
          },
          {
            "id": "11-humanities-301-08",
            "chapterNo": 8,
            "title": "Hornbill, Poem 2: The Laburnum Top"
          },
          {
            "id": "11-humanities-301-09",
            "chapterNo": 9,
            "title": "Snapshots, Lesson 1: The Summer of the Beautiful White Horse"
          },
          {
            "id": "11-humanities-301-10",
            "chapterNo": 10,
            "title": "Snapshots, Lesson 2: The Address"
          },
          {
            "id": "11-humanities-301-11",
            "chapterNo": 11,
            "title": "Snapshots, Lesson 3: Mother’s Day"
          },
          {
            "id": "11-humanities-301-12",
            "chapterNo": 12,
            "title": "Hornbill, Poem 3: The Voice of the Rain"
          },
          {
            "id": "11-humanities-301-13",
            "chapterNo": 13,
            "title": "Hornbill, Poem 4: Childhood"
          },
          {
            "id": "11-humanities-301-14",
            "chapterNo": 14,
            "title": "Hornbill, Lesson 4: The Adventure"
          },
          {
            "id": "11-humanities-301-15",
            "chapterNo": 15,
            "title": "Hornbill, Lesson 5: Silk Road"
          },
          {
            "id": "11-humanities-301-16",
            "chapterNo": 16,
            "title": "Hornbill, Poem 5: Father to Son"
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
          },
          {
            "id": "11-humanities-301-19",
            "chapterNo": 19,
            "title": "Hornbill, Lesson 6: Landscape of the Soul"
          },
          {
            "id": "11-humanities-301-20",
            "chapterNo": 20,
            "title": "Hornbill, Lesson 7: The Ailing Planet: the Green Movement's Role"
          },
          {
            "id": "11-humanities-301-21",
            "chapterNo": 21,
            "title": "Hornbill, Lesson 8: The Browning Version"
          },
          {
            "id": "11-humanities-301-22",
            "chapterNo": 22,
            "title": "Snapshots, Lesson 6: Ranga's Marriage"
          },
          {
            "id": "11-humanities-301-23",
            "chapterNo": 23,
            "title": "Snapshots, Lesson 7: Albert Einstein at School"
          },
          {
            "id": "11-humanities-301-24",
            "chapterNo": 24,
            "title": "Snapshots, Lesson 8: The Ghat of the Only World"
          }
        ]
      },
      {
        "code": "302",
        "name": "Hindi (Elective)",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "11-humanities-302-01",
            "chapterNo": 1,
            "title": "अंतरा भाग-1: गद्य खंड"
          },
          {
            "id": "11-humanities-302-02",
            "chapterNo": 2,
            "title": "अंतरा भाग-1: काव्य खंड"
          },
          {
            "id": "11-humanities-302-03",
            "chapterNo": 3,
            "title": "अंतराल भाग-1"
          },
          {
            "id": "11-humanities-302-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम, इकाई 1: जनसंचार माध्यम और लेखन"
          },
          {
            "id": "11-humanities-302-05",
            "chapterNo": 5,
            "title": "अभिव्यक्ति और माध्यम, इकाई 2: सृजनात्मक लेखन"
          },
          {
            "id": "11-humanities-302-06",
            "chapterNo": 6,
            "title": "अभिव्यक्ति और माध्यम, इकाई 3: व्यावहारिक लेखन"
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
            "title": "Semiconductor Electronics"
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
        "accentColor": "#c89b54",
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
            "title": "Human Health and Disease"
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
        "accentColor": "#6e8ca0",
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
            "title": "Differential Equations"
          },
          {
            "id": "12-science-041-09",
            "chapterNo": 9,
            "title": "Vector Algebra"
          },
          {
            "id": "12-science-041-10",
            "chapterNo": 10,
            "title": "Three-dimensional Geometry"
          },
          {
            "id": "12-science-041-11",
            "chapterNo": 11,
            "title": "Linear Programming"
          },
          {
            "id": "12-science-041-12",
            "chapterNo": 12,
            "title": "Probability"
          }
        ]
      },
      {
        "code": "083",
        "name": "Computer Science",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "12-science-083-01",
            "chapterNo": 1,
            "title": "Computational Thinking and Programming"
          },
          {
            "id": "12-science-083-02",
            "chapterNo": 2,
            "title": "Computer Networks"
          },
          {
            "id": "12-science-083-03",
            "chapterNo": 3,
            "title": "Database Management"
          }
        ]
      },
      {
        "code": "046",
        "name": "Engineering Graphics",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-science-046-01",
            "chapterNo": 1,
            "title": "Isometric Projection"
          },
          {
            "id": "12-science-046-02",
            "chapterNo": 2,
            "title": "Machine Drawing"
          },
          {
            "id": "12-science-046-03",
            "chapterNo": 3,
            "title": "Bearings"
          },
          {
            "id": "12-science-046-04",
            "chapterNo": 4,
            "title": "Rod Joints"
          },
          {
            "id": "12-science-046-05",
            "chapterNo": 5,
            "title": "Tie-rod and Pipe Joint"
          }
        ]
      },
      {
        "code": "064",
        "name": "Home Science",
        "accentColor": "#7d9b76",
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
            "title": "Development Communication and Journalism"
          },
          {
            "id": "12-science-064-09",
            "chapterNo": 9,
            "title": "Design for Fabric and Apparel"
          },
          {
            "id": "12-science-064-10",
            "chapterNo": 10,
            "title": "Fashion Design and Merchandising"
          },
          {
            "id": "12-science-064-11",
            "chapterNo": 11,
            "title": "Care and Maintenance of Fabrics in Institutions"
          },
          {
            "id": "12-science-064-12",
            "chapterNo": 12,
            "title": "Hospitality Management"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#c89b54",
        "chapters": [
          {
            "id": "12-science-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "12-science-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills"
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
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-science-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-science-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-science-301-11",
            "chapterNo": 11,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-science-301-12",
            "chapterNo": 12,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-science-301-13",
            "chapterNo": 13,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-science-301-14",
            "chapterNo": 14,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-science-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-science-301-16",
            "chapterNo": 16,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-science-301-17",
            "chapterNo": 17,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-science-301-18",
            "chapterNo": 18,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-science-301-19",
            "chapterNo": 19,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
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
            "title": "Differential Equations"
          },
          {
            "id": "12-commerce-041-09",
            "chapterNo": 9,
            "title": "Vector Algebra"
          },
          {
            "id": "12-commerce-041-10",
            "chapterNo": 10,
            "title": "Three-dimensional Geometry"
          },
          {
            "id": "12-commerce-041-11",
            "chapterNo": 11,
            "title": "Linear Programming"
          },
          {
            "id": "12-commerce-041-12",
            "chapterNo": 12,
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
            "title": "Accounting for Partnership Firms"
          },
          {
            "id": "12-commerce-055-02",
            "chapterNo": 2,
            "title": "Goodwill"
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
            "title": "Issue and Redemption of Debentures"
          },
          {
            "id": "12-commerce-055-09",
            "chapterNo": 9,
            "title": "Financial Statements of a Company"
          },
          {
            "id": "12-commerce-055-10",
            "chapterNo": 10,
            "title": "Analysis of Financial Statements"
          },
          {
            "id": "12-commerce-055-11",
            "chapterNo": 11,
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
        "accentColor": "#6e8ca0",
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
            "title": "Development Experience of India"
          },
          {
            "id": "12-commerce-030-07",
            "chapterNo": 7,
            "title": "Economic Reforms since 1991"
          },
          {
            "id": "12-commerce-030-08",
            "chapterNo": 8,
            "title": "Current Challenges facing Indian Economy"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#9e7b82",
        "chapters": [
          {
            "id": "12-commerce-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "12-commerce-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills"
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
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-commerce-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-commerce-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-commerce-301-11",
            "chapterNo": 11,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-commerce-301-12",
            "chapterNo": 12,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-commerce-301-13",
            "chapterNo": 13,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-commerce-301-14",
            "chapterNo": 14,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-commerce-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-commerce-301-16",
            "chapterNo": 16,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-commerce-301-17",
            "chapterNo": 17,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-commerce-301-18",
            "chapterNo": 18,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-commerce-301-19",
            "chapterNo": 19,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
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
        "code": "302",
        "name": "Hindi (Elective)",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-commerce-302-01",
            "chapterNo": 1,
            "title": "अंतरा भाग-2: काव्य खंड"
          },
          {
            "id": "12-commerce-302-02",
            "chapterNo": 2,
            "title": "अंतरा भाग-2: गद्य खंड"
          },
          {
            "id": "12-commerce-302-03",
            "chapterNo": 3,
            "title": "अंतराल भाग-2"
          },
          {
            "id": "12-commerce-302-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम तथा रचनात्मक लेखन"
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
        "accentColor": "#c96a4b",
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
            "title": "Transport and Communication"
          },
          {
            "id": "12-humanities-029-08",
            "chapterNo": 8,
            "title": "International Trade"
          },
          {
            "id": "12-humanities-029-09",
            "chapterNo": 9,
            "title": "Human Settlements"
          },
          {
            "id": "12-humanities-029-10",
            "chapterNo": 10,
            "title": "Population: Distribution, Density, Growth and Composition"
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
            "title": "Manufacturing Industries"
          },
          {
            "id": "12-humanities-029-15",
            "chapterNo": 15,
            "title": "Planning and Sustainable Development in Indian Context"
          },
          {
            "id": "12-humanities-029-16",
            "chapterNo": 16,
            "title": "Geographical Perspective on Selected Issues and Problems"
          }
        ]
      },
      {
        "code": "027",
        "name": "History",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "12-humanities-027-01",
            "chapterNo": 1,
            "title": "Kings, Farmers and Towns: Early States and Economies"
          },
          {
            "id": "12-humanities-027-02",
            "chapterNo": 2,
            "title": "Kinship, Caste and Class: Early Societies"
          },
          {
            "id": "12-humanities-027-03",
            "chapterNo": 3,
            "title": "Thinkers, Beliefs and Buildings: Cultural Developments"
          },
          {
            "id": "12-humanities-027-04",
            "chapterNo": 4,
            "title": "The Bhakti-Sufi Traditions"
          },
          {
            "id": "12-humanities-027-05",
            "chapterNo": 5,
            "title": "An Imperial Capital: Vijayanagara"
          },
          {
            "id": "12-humanities-027-06",
            "chapterNo": 6,
            "title": "Peasants, Zamindars and the State"
          },
          {
            "id": "12-humanities-027-07",
            "chapterNo": 7,
            "title": "Rebels and the Raj"
          },
          {
            "id": "12-humanities-027-08",
            "chapterNo": 8,
            "title": "Mahatma Gandhi and the Nationalist Movement"
          },
          {
            "id": "12-humanities-027-09",
            "chapterNo": 9,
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
        "accentColor": "#6e8ca0",
        "chapters": [
          {
            "id": "12-humanities-039-01",
            "chapterNo": 1,
            "title": "Introducing Indian Society"
          },
          {
            "id": "12-humanities-039-02",
            "chapterNo": 2,
            "title": "The Demographic Structure of Indian Society"
          },
          {
            "id": "12-humanities-039-03",
            "chapterNo": 3,
            "title": "Social Institutions: Continuity and Change"
          },
          {
            "id": "12-humanities-039-04",
            "chapterNo": 4,
            "title": "The Market as a Social Institution"
          },
          {
            "id": "12-humanities-039-05",
            "chapterNo": 5,
            "title": "Patterns of Social Inequality and Exclusion"
          },
          {
            "id": "12-humanities-039-06",
            "chapterNo": 6,
            "title": "The Challenges of Cultural Diversity"
          },
          {
            "id": "12-humanities-039-07",
            "chapterNo": 7,
            "title": "Structural Change"
          },
          {
            "id": "12-humanities-039-08",
            "chapterNo": 8,
            "title": "Cultural Change"
          },
          {
            "id": "12-humanities-039-09",
            "chapterNo": 9,
            "title": "Change and Development in Rural Society"
          },
          {
            "id": "12-humanities-039-10",
            "chapterNo": 10,
            "title": "Change and Development in Industrial Society"
          },
          {
            "id": "12-humanities-039-11",
            "chapterNo": 11,
            "title": "Social Movements"
          }
        ]
      },
      {
        "code": "030",
        "name": "Economics",
        "accentColor": "#9e7b82",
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
            "title": "Development Experience of India"
          },
          {
            "id": "12-humanities-030-07",
            "chapterNo": 7,
            "title": "Economic Reforms since 1991"
          },
          {
            "id": "12-humanities-030-08",
            "chapterNo": 8,
            "title": "Current Challenges facing Indian Economy"
          }
        ]
      },
      {
        "code": "301",
        "name": "English Core",
        "accentColor": "#c96a4b",
        "chapters": [
          {
            "id": "12-humanities-301-01",
            "chapterNo": 1,
            "title": "Reading Skills"
          },
          {
            "id": "12-humanities-301-02",
            "chapterNo": 2,
            "title": "Creative Writing Skills"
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
            "title": "Flamingo, Poem 1: My Mother at Sixty-six"
          },
          {
            "id": "12-humanities-301-09",
            "chapterNo": 9,
            "title": "Flamingo, Poem 2: Keeping Quiet"
          },
          {
            "id": "12-humanities-301-10",
            "chapterNo": 10,
            "title": "Flamingo, Poem 3: A Thing of Beauty"
          },
          {
            "id": "12-humanities-301-11",
            "chapterNo": 11,
            "title": "Vistas, Lesson 1: The Third Level"
          },
          {
            "id": "12-humanities-301-12",
            "chapterNo": 12,
            "title": "Vistas, Lesson 2: The Tiger King"
          },
          {
            "id": "12-humanities-301-13",
            "chapterNo": 13,
            "title": "Vistas, Lesson 3: Journey to the End of the Earth"
          },
          {
            "id": "12-humanities-301-14",
            "chapterNo": 14,
            "title": "Vistas, Lesson 4: The Enemy"
          },
          {
            "id": "12-humanities-301-15",
            "chapterNo": 15,
            "title": "Flamingo, Lesson 6: Poets and Pancakes"
          },
          {
            "id": "12-humanities-301-16",
            "chapterNo": 16,
            "title": "Flamingo, Lesson 7: The Interview"
          },
          {
            "id": "12-humanities-301-17",
            "chapterNo": 17,
            "title": "Flamingo, Lesson 8: Going Places"
          },
          {
            "id": "12-humanities-301-18",
            "chapterNo": 18,
            "title": "Flamingo, Poem 4: A Roadside Stand"
          },
          {
            "id": "12-humanities-301-19",
            "chapterNo": 19,
            "title": "Flamingo, Poem 5: Aunt Jennifer’s Tigers"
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
        "code": "302",
        "name": "Hindi (Elective)",
        "accentColor": "#7d9b76",
        "chapters": [
          {
            "id": "12-humanities-302-01",
            "chapterNo": 1,
            "title": "अंतरा भाग-2: काव्य खंड"
          },
          {
            "id": "12-humanities-302-02",
            "chapterNo": 2,
            "title": "अंतरा भाग-2: गद्य खंड"
          },
          {
            "id": "12-humanities-302-03",
            "chapterNo": 3,
            "title": "अंतराल भाग-2"
          },
          {
            "id": "12-humanities-302-04",
            "chapterNo": 4,
            "title": "अभिव्यक्ति और माध्यम तथा रचनात्मक लेखन"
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
