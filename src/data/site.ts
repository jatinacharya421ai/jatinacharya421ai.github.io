// All of the site's facts live here. Only add what Jatin has done and can talk through in an interview.

export const links = {
  email: 'jatinacharya421@gmail.com',
  github: 'https://github.com/jatinacharya421ai',
  linkedin: 'https://www.linkedin.com/in/jatin-acharya-36479628a/',
  neetcode: 'https://github.com/jatinacharya421ai/neetcode-submissions',
  resume: '/resume.pdf',
};

export type Figure = { label: string; value: number; display: string; tone: 'accent' | 'ink' | 'muted' };

export type Shot = { src: string; alt: string; width: number; height: number; caption: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  oneLiner: string;
  tags: string[];
  links: { label: string; href: string }[];
  context?: string;
  problem: string;
  sections: { heading: string; items: string[] }[];
  figure?: { heading: string; caption: string; bars: Figure[] };
  stack: string;
  highlights: string[];
  shot: Shot;
  extra?: Shot;
};

export const projects: Project[] = [
  {
    slug: 'benchmate',
    name: 'BenchMate',
    kind: 'Multi-agent assistant with FastAPI and Gemini',
    year: '2026',
    oneLiner:
      'Ask a motor testbench what would happen, and get an answer backed by a test it just ran, with the run and timestamp cited.',
    highlights: [
      'One chat box sends each question to one of three agents. Each can use only its own tools: run a simulated test, query stored runs in SQLite, or search project notes.',
      'Answers cite the run and time, or the note, they came from. Citations that no tool returned are removed before you see them.',
      'Uses Gemini function calling when a key is set and falls back to fixed rules otherwise. In rule mode it sent 26 of 28 held-out questions to the right agent.',
    ],
    tags: ['Python', 'FastAPI', 'SQLite', 'Gemini', 'BM25', 'C', 'JavaScript'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/jatinacharya421ai/benchmate' }],
    context: 'An assistant for SENTINEL. Every test runs on a simulation of its C controller, never on the real hardware.',
    problem:
      'Asking what a controller would do in a fault usually means reading its code or setting up a test by hand. An assistant can answer faster, but only if its answer comes from a test or a document rather than from a language model’s guess.',
    sections: [
      {
        heading: 'Three agents, each with its own tools',
        items: [
          'Tester answers “what happens if…” by compiling and running SENTINEL’s C controller against the requested fault, then looking up the fault codes it raised.',
          'Analyst answers “why did the last run stop?” by reading stored runs from SQLite.',
          'Guide answers “how is health calculated?” by searching SENTINEL’s notes with BM25.',
        ],
      },
      {
        heading: 'Keeping answers honest',
        items: [
          'Every claim carries a citation such as [run 1 @ 5.55s]. A citation that no tool returned is stripped before the answer is shown.',
          'If the Gemini call fails or no key is set, fixed rules pick the agent and write the answer, so the app still works.',
          'The FastAPI server limits each visitor to 20 questions a minute and 500 characters a question. Tests run with pytest in GitHub Actions, and the app ships as a Docker image.',
        ],
      },
      {
        heading: 'What it doesn’t prove',
        items: [
          'Results come from a simulation, not the bench, and are not for real safety decisions.',
          'The 28 held-out questions were written alongside the project, so they are a check, not a benchmark. Rule mode misses wording like “pull the network cable”.',
          'The Gemini path is tested against a stand-in for the API and has not yet been scored with the real model. The code was written with AI assistance.',
        ],
      },
    ],
    figure: {
      heading: 'Held-out results, rule mode',
      caption: 'Share correct on 28 questions not used for tuning (python -m benchmate.evaluate).',
      bars: [
        { label: 'Right agent', value: 26 / 28, display: '26 / 28', tone: 'accent' },
        { label: 'Right faults', value: 8 / 10, display: '8 / 10', tone: 'muted' },
        { label: 'Right note', value: 1, display: '13 / 13', tone: 'muted' },
      ],
    },
    stack: 'Python, FastAPI, SQLite, C, Gemini function calling, BM25 search, pytest, Docker, plain JavaScript',
    shot: {
      src: '/img/benchmate-answer.webp',
      alt: 'BenchMate answering “What happens if the heartbeat is lost at 80%?” with the run it simulated, the fault code it looked up, and a chart of requested and allowed power',
      width: 760,
      height: 560,
      caption: 'A real answer in rule mode: the Tester agent ran the test, cited the run and plotted requested and allowed power.',
    },
  },
  {
    slug: 'sentinel',
    name: 'SENTINEL',
    kind: 'Fault monitoring with machine learning, team of two',
    year: '2026',
    oneLiner:
      'A platform that watches a real motor, uses machine learning to flag unusual behaviour, and limits power when its data can’t be trusted.',
    highlights: [
      'A Python workstation combines Isolation Forest, One-Class SVM, Mahalanobis distance and drift monitoring against a healthy baseline.',
      'Across 57,670 recorded telemetry rows, no command broke the 30% cap in degraded mode or the zero-output rule in fail-safe.',
      'Live data flows from four controllers over CAN, Wi-Fi and MQTT to the workstation and a 3D web dashboard.',
    ],
    tags: ['Python', 'scikit-learn', 'Anomaly detection', 'C', 'MQTT', 'STM32'],
    links: [
      { label: 'Try the simulator', href: 'https://jatinacharya421ai.github.io/sentinel/' },
      { label: 'Source on GitHub', href: 'https://github.com/jatinacharya421ai/sentinel' },
    ],
    context: 'Built with Aymaan Tihami, and written up as a course conference paper at MIT Manipal in October 2026.',
    problem:
      'A motor told to run fast may read as slow because it is loaded, its encoder has come loose, its power is gone, or the reading is simply old. The symptoms look alike but need different responses, so the controller has to judge its information as well as the command.',
    sections: [
      {
        heading: 'Spotting unusual behaviour',
        items: [
          'A 3D interface and a Python workstation read the telemetry. Neither can command the motor.',
          'The workstation compares the motor with a measured reference, using Isolation Forest, One-Class SVM, Mahalanobis distance and a drift monitor.',
        ],
      },
      {
        heading: 'How it decides',
        items: [
          'Throttle, motion-sensor and network confidence combine into one health score from 0 to 100.',
          'Below 90 it warns, below 70 it caps power at 30%, and below 40 it latches the output at zero.',
          'An emergency stop or a lost current sensor skips the score, so healthy sensors can’t average it away.',
          'Recovery is slower than failure. Each step back needs a steady period, and a fail-safe needs a deliberate reset and a separate re-arm.',
        ],
      },
      {
        heading: 'What it doesn’t prove',
        items: [
          'This is one small motor on a bench, with thresholds chosen for a demonstrator. It isn’t a certified safety system.',
          'There were no independently labelled fault trials on the hardware, so the paper claims no diagnostic accuracy.',
          'The code on GitHub and the browser simulator were re-created from the paper with AI assistance. They are not the original bench firmware.',
        ],
      },
    ],
    figure: {
      heading: 'The motor reference',
      caption: 'Median reported speed at each command band, from 133 stored samples. The encoder scale is assumed, not calibrated.',
      bars: [
        { label: '20% command', value: 135 / 685, display: '135 rpm', tone: 'muted' },
        { label: '40% command', value: 274 / 685, display: '274 rpm', tone: 'muted' },
        { label: '60% command', value: 411 / 685, display: '411 rpm', tone: 'muted' },
        { label: '80% command', value: 577 / 685, display: '577 rpm', tone: 'muted' },
        { label: '100% command', value: 1, display: '685 rpm', tone: 'accent' },
      ],
    },
    stack: 'STM32F411, Arduino Uno and Nano, MCP2515 CAN controllers, ESP32, C, MQTT, Python, scikit-learn, Three.js',
    shot: {
      src: '/img/sentinel-testbench.webp',
      alt: 'The SENTINEL testbench: controller boards on breadboards, a motor and wheel, a relay and a red emergency stop',
      width: 1600,
      height: 738,
      caption: 'The physical testbench, with the motor and wheel in front and the emergency stop on the right.',
    },
    extra: {
      src: '/img/sentinel-simulator.webp',
      alt: 'The browser simulator in the DEGRADED state, with an 85% request capped at 30%',
      width: 1200,
      height: 834,
      caption: 'The simulator in its degraded state: 85% requested, 30% allowed.',
    },
  },
  {
    slug: 'irrigo',
    name: 'IrriGo',
    kind: 'Autonomous agriculture robot, team of four',
    year: '2025',
    oneLiner:
      'A two-part system that waters only the parts of a field that need it: a base station senses dry zones, and a mobile robot drives out to them.',
    highlights: [
      'I wrote the robot’s software in C and set up its Wi-Fi link to the base station.',
      'A stationary base station monitors soil moisture across zones and sends watering commands wirelessly.',
      'The robot follows its path, avoids obstacles, runs its pump for a set time at the dry zone, then resumes patrol.',
      'Presented at Synchron’25, the Sensors & Tech flagship event at Manipal Institute of Technology.',
    ],
    tags: ['C', 'IoT', 'Wi-Fi', 'Robotics'],
    links: [{ label: 'More on LinkedIn', href: 'https://www.linkedin.com/in/jatin-acharya-36479628a/' }],
    context: 'Built with Aymaan Tihami, Tarosh Singh and Aryan Patil.',
    problem:
      'Farming often treats a whole field as one uniform area. Water is wasted on zones that don’t need it, and dry spots are noticed late because there is no live data for each zone.',
    sections: [
      {
        heading: 'How it works',
        items: [
          'The base station reads the sensors and works out which zones are drying out.',
          'It sends the robot a mission over Wi-Fi.',
          'The robot navigates the field by following a line, and avoids objects in its way.',
          'At the zone, the pump runs for a set time. The robot then goes back to patrol.',
        ],
      },
      {
        heading: 'What the prototype doesn’t do yet',
        items: [
          'Line following is a prototype choice. The plan is LiDAR and visual SLAM, so the robot can map a farm or greenhouse itself.',
          'Camera-based models could spot weeds, pests and nutrient deficiencies.',
          'Several low-cost robots could share data and cover a larger field together.',
        ],
      },
    ],
    stack: 'Soil-moisture sensors, a stationary base station, a Wi-Fi link, and a line-following robot with object avoidance and a water pump',
    shot: {
      src: '/img/irrigo-poster.webp',
      alt: 'IrriGo project poster: the robot with its water tank, the base station, sensors and mobile robot architecture, and how the system works',
      width: 512,
      height: 712,
      caption: 'The project poster, with the robot and the system architecture.',
    },
  },
];

export const experience = [
  { role: 'Management Committee Member', org: 'HackerRank Campus Crew MIT', dates: 'Dec 2025 – May 2026' },
  { role: 'Management Committee Member', org: 'Goonj MAHE', dates: 'Aug 2025 – May 2026' },
  { role: 'Organizing Committee', org: 'Revels, MIT Manipal', dates: 'Jan 2026 – Feb 2026' },
];

const verify = 'https://www.coursera.org/account/accomplishments/verify/';
export const certificates = [
  { name: 'Python for Data Science, AI & Development', by: 'IBM', date: 'Jun 2026', href: verify + 'HJ1ZXYK6EOLU' },
  { name: 'Generative AI: Prompt Engineering Basics', by: 'IBM', date: 'May 2026', href: verify + 'BF4AHYZD4TAE' },
  { name: 'Generative AI: Introduction and Applications', by: 'IBM', date: 'May 2026', href: verify + '3571001GD7Y3' },
  { name: 'Introduction to Artificial Intelligence (AI)', by: 'IBM', date: 'Apr 2026', href: verify + 'CFE425O7YSOP' },
  { name: 'Learning How to Learn', by: 'Deep Teaching Solutions', date: 'Apr 2026', href: verify + 'K7KZNO66ZNRC' },
];

export const skills = [
  { group: 'Languages', items: 'Python, C, SQL, JavaScript' },
  { group: 'Backend', items: 'FastAPI, REST APIs, SQLite, relational databases, Docker' },
  { group: 'AI and data', items: 'LLM function calling, multi-agent routing, BM25 retrieval, scikit-learn, anomaly detection, pandas, NumPy' },
  { group: 'Core CS', items: 'Data structures and algorithms, object-oriented programming, DBMS' },
  { group: 'Tools', items: 'Git, GitHub Actions, pytest' },
  { group: 'Embedded', items: 'STM32, Arduino, ESP32, CAN, MQTT' },
];

export const achievements = [
  { name: 'NeetCode practice repo', note: 'Data structures and algorithms, SQL, Python and OOP, all public', href: 'https://github.com/jatinacharya421ai/neetcode-submissions' },
  { name: 'State English Debate Competition', note: '3rd place' },
  { name: 'State Badminton Championship', note: '5th place' },
];
