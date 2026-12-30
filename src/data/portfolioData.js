export const portfolioData = {
  // EDIT: Personal identity & Hero details
  name: 'Mohammad Ghazou',
  initials: 'MG',
  avatarLabel: 'CE / IoT',
  role: 'Computer & IoT Engineering Student',
  badgeText: 'Open to internships & collaborations',
  bio: 'Computer Engineering & IoT student building reliable embedded systems, connected devices, and clean modern web interfaces. Focused on turning hardware and software concepts into practical, working products.',

  // EDIT: Contact & social links
  email: 'mohammad.ghazou@example.com',
  githubUrl: 'https://github.com/yourusername',
  linkedinUrl: 'https://linkedin.com/in/yourusername',

  // EDIT: About section paragraphs & quick facts
  aboutParagraphs: [
    'I am a Computer Engineering and Internet of Things student at Yarmouk University (Class of 2025). I enjoy working across the full stack—from microcontrollers and sensors up to responsive web dashboards.',
    'When I am not studying or debugging firmware, I build side projects to sharpen my problem-solving skills in C++, Python, JavaScript, and React.',
  ],
  highlights: [
    { label: 'University', value: 'Yarmouk University' },
    { label: 'Major', value: 'Computer Eng. / IoT' },
    { label: 'Location', value: 'Irbid, Jordan' },
    { label: 'Focus', value: 'Embedded Systems & Web' },
  ],

  // EDIT: Skill categories and tags
  skillGroups: [
    {
      title: 'Programming Languages',
      items: ['C / C++', 'Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SQL'],
    },
    {
      title: 'IoT & Embedded Systems',
      items: ['ESP32 / Arduino', 'MQTT', 'Sensor Integration', 'UART / I2C / SPI', 'Git & GitHub'],
    },
    {
      title: 'Web & Tools',
      items: ['React', 'Vite', 'REST APIs', 'Linux CLI', 'VS Code'],
    },
  ],

  // EDIT: Featured projects (displayed in a 2-column grid)
  projects: [
    {
      id: 'smart-room-monitor',
      title: 'Smart Room Environment Monitor',
      category: 'IoT / Hardware',
      description:
        'An ESP32-based environmental monitoring node that reads temperature, humidity, and air quality sensors, publishing real-time telemetry over MQTT to a lightweight web dashboard.',
      tech: ['ESP32', 'C++', 'MQTT', 'React'],
      repoUrl: 'https://github.com/yourusername/smart-room-monitor',
      liveUrl: 'https://yourusername.github.io/smart-room-monitor',
    },
    {
      id: 'study-timer-dashboard',
      title: 'Focus & Study Planner',
      category: 'Web App',
      description:
        'A distraction-free Pomodoro timer and task tracker designed for engineering students, featuring session history, keyboard shortcuts, and automatic localStorage persistence.',
      tech: ['React', 'Vite', 'CSS Custom Properties'],
      repoUrl: 'https://github.com/yourusername/study-planner',
      liveUrl: 'https://yourusername.github.io/study-planner',
    },
    {
      id: 'serial-log-viewer',
      title: 'Serial Data Visualizer',
      category: 'Tooling',
      description:
        'A browser utility that parses incoming comma-separated sensor logs from microcontroller serial output and renders clean, readable metrics and threshold alerts.',
      tech: ['JavaScript', 'HTML5', 'CSS3'],
      repoUrl: 'https://github.com/yourusername/serial-visualizer',
      liveUrl: '',
    },
    {
      id: 'personal-portfolio',
      title: 'Minimal Developer Portfolio',
      category: 'Frontend',
      description:
        'This responsive, zero-framework-CSS portfolio built with React and Vite, supporting instant light/dark theming, accessible navigation, and single-file content editing.',
      tech: ['React', 'Vite', 'lucide-react'],
      repoUrl: 'https://github.com/yourusername/portfolio',
      liveUrl: 'https://yourusername.github.io/portfolio',
    },
  ],

  // EDIT: Navigation links
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
};