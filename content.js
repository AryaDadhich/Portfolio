// ─────────────────────────────────────────────────────────────────────────────
//  content.js — the only file you need to edit.
//  All text, links, project data, demo settings and the colour palette live here.
//  Anything written as "[ADD: …]" is a placeholder: it is shown on the site with a
//  dashed outline (and never rendered as a link) until you replace it.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  meta: {
    siteTitle: 'Arya Dadhich — Data & ML Engineer',
    description:
      'Portfolio of Arya Dadhich, a data engineer and ML practitioner: data pipelines on AWS, computer vision, and analytical models, with interactive project demos.',
    siteUrl: 'https://portfoliowebsite-ten-puce.vercel.app/', // used for the og:url tag only
  },

  // Extracted from the portrait photo with tools/extract-palette.mjs (colorthief).
  // Light pastel fills only; `ink` is the single dark colour for text and line art.
  palette: {
    paper: '#f9f8f3',
    paperDeep: '#f4f2e9',
    tintSky: '#d5e0ee',
    tintMeadow: '#e4e9d6',
    tintSand: '#efebd4',
    accent: '#a5bad5',
    accentInk: '#345174',
    ink: '#353222',
    inkSoft: '#676351',
  },
  // Dark theme: deep blue background, muted blue-toned tints, light ink.
  paletteDark: {
    paper: '#121a27',
    paperDeep: '#182231',
    tintSky: '#22344e',
    tintMeadow: '#21393c',
    tintSand: '#2e3348',
    accent: '#3d5682',
    accentInk: '#a9c5ec',
    ink: '#e6ebf3',
    inkSoft: '#a8b2c5',
  },

  person: {
    name: 'Arya Dadhich',
    headline: 'Data engineer and ML practitioner. I build end-to-end data pipelines and computer vision systems that turn raw data into decisions.',
    email: 'aryadadhichwp@gmail.com',
    linkedin: 'https://www.linkedin.com/in/aryadadhich/',
    github: 'https://github.com/AryaDadhich',
    location: 'Bengaluru, India',
    photo: 'assets/portrait.jpg',
    cv: 'assets/Arya_Dadhich_CV.pdf',
    bio: [
      'I am a data engineer and AI/ML practitioner with hands-on experience designing end-to-end data pipelines, deploying computer vision solutions, and building analytical models that drive business decisions.',
      'At ZS Associates I designed and maintained pipelines across the full data lifecycle, from landing through standardised and normalised layers to MDM, on AWS (S3, Glue, Athena, EMR) with Apache Airflow. Before that, at Marico, I shipped an object detection system that identifies over 50 SKUs on retail shelves and built regression models for trade-offer optimisation.',
      'I hold an Integrated MTech in Computer Science Engineering (Business Analytics) from Vellore Institute of Technology. Outside work I have led a 20+ member dramatics club, reached the top 100 of the Rakuten RAKATHON, and trek at high altitude.',
    ],
    status: 'Now looking for machine learning and computer vision roles, ideally at space-tech and deep-tech startups, or anywhere the work makes a real difference.',
  },

  // ── Home ───────────────────────────────────────────────────────────────────
  home: {
    // The home screen has no text of its own. The intro stages are shortcuts, filled from the lists further down:
    //   scatter dots   → `projects`  (one dot per project)
    //   network nodes  → `beyond`    (one node per card; placeholder titles are skipped)
    //   trail stars    → `timeline`  (oldest at the bottom, the last entry at the summit)
    // Add items to those lists and they appear here automatically (up to 20 / 19 / 18).
    aboutNodeLabel: 'About me',
    // The flag on the summit of the trail: the climb that comes next. Remove this to leave the summit bare.
    summit: { label: "What's next?", full: "What's next: ML & computer vision in space and deep tech. Let's talk.", href: 'about.html#contact' },
    // One line under each intro stage (dot, scatter plot, neural network, trail), plus a small hint.
    captions: [
      { line: 'Every dataset begins with a single point.', hint: 'scroll or pinch to zoom in', hintTouch: 'pinch or swipe up to zoom in' },
      { line: 'Unclustered experiments across different spaces.' },
      { line: 'The hidden layers connecting who I am.' },
      { line: 'Tracing the path from where I started to here.' },
    ],
    bullets: [
      { label: 'Projects', href: 'projects.html', tint: 'tintSky', icon: 'nodes' },
      { label: 'About me', href: 'about.html', tint: 'tintMeadow', icon: 'person' },
      { label: 'Experience', href: 'experience.html', tint: 'tintSand', icon: 'trail' },
      { label: 'Contact', href: 'about.html#contact', tint: 'accent', icon: 'mail' },
    ],
  },

  nav: [
    { label: 'Projects', href: 'projects.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Experience', href: 'experience.html' },
  ],

  // ── Projects ───────────────────────────────────────────────────────────────
  // A project may have a demo (demo.module is a file in js/demos/) or none at all: just leave `demo` out.
  projects: [
    {
      id: 'gesture',
      short: 'Gesture Control', // label on the home scatter plot
      title: 'Gesture-Based Upper-Body Recognition for Virtual Game Interfaces',
      period: 'Dec 2021 – Mar 2022',
      context: 'Self-learning project · Computer vision · Human-computer interaction',
      summary:
        'A gesture recognition system that combines gesture spotting with real-time recognition on MediaPipe pose estimation, so a player controls a virtual game with their body instead of a keyboard or controller.',
      highlights: [
        'Mapped upper-body skeletal landmarks to custom game control bindings with PyAutoGUI.',
        'Backed by a multi-database architecture storing user gesture profiles and session data.',
      ],
      tags: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'MySQL', 'MongoDB', 'Cassandra', 'Oracle GCP'],
      links: [{ label: 'GitHub', href: 'https://github.com/AryaDadhich/PosePlay' }],
      // demo is optional. title = the small heading, note = a disclaimer (shown in brackets, small and muted).
      demo: {
        module: 'pose',
        title: 'Move, and it moves with you',
        note: 'Runs fully in your browser. No video is uploaded or stored.',
        config: {
          // Pinned versions; loaded only after "Try it" is pressed.
          visionBundle: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs',
          wasmPath: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm',
          model: 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
          video: { width: 480, height: 360 },
          smoothing: 0.45, // 0 = raw, closer to 1 = smoother but laggier
        },
      },
    },
    {
      id: 'shelf',
      short: 'Share of Shelf', // label on the home scatter plot
      title: 'Share of Shelf — Modern Trade',
      period: 'Jan 2024 – Jul 2024',
      context: 'AI/ML Intern, Marico Limited · Computer vision',
      summary:
        'An object detection model (Single Shot Detection with ElasticNet and MobileNet backbones) that identifies over 50 SKUs on modern-trade retail shelves, with an analytics pipeline and real-time dashboard for the Modern Trade team.',
      highlights: [
        'Processed and annotated approximately 2,000 images per SKU category.',
        'End-to-end pipeline: ingestion, preprocessing, batch inference and continuous retraining cycles.',
        'Dashboard gave live visibility into SKU placement and competitor shelf activity; inference results and image metadata processed with Spark and Hadoop (HDFS).',
      ],
      tags: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'Apache Spark', 'Hadoop', 'HDFS', 'Python'],
      links: [],
      demo: {
        module: 'shelf',
        title: 'Spot the products on a shelf',
        note: 'Illustrative shelf, not Marico data.',
        config: { brands: ['Own brand', 'Competitor A', 'Competitor B'] },
      },
    },
    {
      id: 'trade',
      short: 'Trade Offers', // label on the home scatter plot
      title: 'Trade Offer Optimisation',
      period: 'Jan 2024 – Jul 2024',
      context: 'AI/ML Intern, Marico Limited · Statistical modelling',
      summary:
        'Regression models quantifying how trade promotional offers relate to sales volume. A multilevel model evaluated the differing impact of offers across channel, geography and SKU level.',
      highlights: [
        'Applied custom feature elimination in Python to improve model parsimony and predictive accuracy.',
        'Worked with the Trade Marketing team to turn model outputs into spend allocation recommendations across channels, geographies and SKUs.',
      ],
      tags: ['Python', 'Scikit-learn', 'Linear Regression', 'Multilevel Regression', 'Feature Elimination'],
      links: [],
    },
    {
      id: 'recommender',
      short: 'Movie Recommender', // label on the home scatter plot
      title: 'Meme-Enhanced Hybrid Movie Recommender with Cold Start Resolution',
      period: 'Dec 2022 – Mar 2023',
      context: 'Self-learning project · Recommender systems',
      summary:
        'A hybrid recommendation engine combining content-based and collaborative filtering. It addresses the cold start problem by using profile-based memes and popular film dialogues as proxy preference signals for new users.',
      highlights: [
        'Personalises from the first session, before a user has any viewing history.',
        'Dashboard built with Python, Pandas and Streamlit with an HTML/CSS front end.',
      ],
      tags: ['Python', 'Pandas', 'Streamlit', 'HTML/CSS', 'Tableau', 'Power BI', 'Plotly', 'ggplot2', 'Matplotlib', 'Seaborn'],
      links: [{ label: 'GitHub', href: 'https://github.com/AryaDadhich/Buzzinga-Movie-Recommender-System-with-Memes' }],
      demo: {
        module: 'recommender',
        title: 'Pick what you like',
        note: 'Small illustrative catalogue and synthetic ratings, not the original dataset.',
        config: {},
      },
    },
    {
      id: 'renal',
      short: 'Kidney Stone Detection', // label on the home scatter plot
      title: 'Detection of Renal Calculi (Kidney Stones)',
      period: 'Jul 2021 – Dec 2021',
      context: 'Self-learning project · Medical image processing',
      summary:
        'A diagnostic tool for detecting renal calculi in medical images, using colour deconvolution for pre-processing and morphological reconstruction for segmentation.',
      highlights: [
        'Over 95% accuracy in feature extraction and classification of renal stones.',
        'Outcome: 20% reduction in diagnostic errors.',
      ],
      tags: ['MATLAB', 'Image Processing Toolbox', 'Segmentation', 'Classification'],
      links: [], // no public repo found for this one
    },
  ],

  // ── About ──────────────────────────────────────────────────────────────────
  skills: [
    { group: 'Languages & query', items: ['Python', 'SQL', 'R', 'MATLAB'] },
    { group: 'Cloud & data engineering', items: ['AWS S3', 'AWS Glue', 'AWS Athena', 'AWS EMR', 'Apache Airflow', 'Apache Spark', 'Hadoop', 'HDFS', 'ETL pipelines', 'Git'] },
    { group: 'Machine learning & AI', items: ['TensorFlow', 'Keras', 'PyTorch', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'Object detection (SSD, MobileNet, ElasticNet)'] },
    { group: 'Data & visualisation', items: ['Pandas', 'Tableau', 'Power BI', 'Plotly', 'Matplotlib', 'Seaborn', 'ggplot2', 'Streamlit'] },
    { group: 'Databases', items: ['MySQL', 'MongoDB', 'Cassandra', 'Oracle', 'NoSQL'] },
    { group: 'Analytics', items: ['Big data analytics', 'Predictive analytics', 'Prescriptive analytics', 'Statistical modelling', 'Regression analysis'] },
  ],

  // "Life beyond code" cards. To add one, copy a line. icon: mountain | play | curtain | sprout | book | camera | plus
  // tint: tintSky | tintMeadow | tintSand. Leave href as '' for a card with no link.
  beyond: [
    { title: 'Trekking', text: 'High-altitude treks reaching 15,000 ft. Photos and a list of expeditions.', href: 'trekking.html', icon: 'mountain', tint: 'tintSky' },
    { title: 'Writing & posts', text: 'Notes and posts on LinkedIn, X and Substack. A few of them are just below.', href: '', icon: 'book', tint: 'tintSand' },
    { title: 'Theatre', text: 'General Secretary of the Dramatics Club at VIT; performed at inter-collegiate festivals at IITs and NITs.', href: '', icon: 'curtain', tint: 'tintMeadow' },
    { title: 'Volunteering', text: 'Relief drives, rainy-road rescues, plantation drives and teaching at an orphanage.', href: 'volunteering.html', icon: 'sprout', tint: 'tintSky' },
  ],

  // The Volunteering page. art: truck | sapling | rain | relief | care | class (small animated drawings)
  volunteering: {
    intro: "Things I keep showing up for, some of them since I was nine.",
    items: [
      { title: 'Ganesh Visarjan seva', text: 'Free food and water for the crews of more than 400 trucks on the immersion route, handed out on the roadside as the processions rolled past.', art: 'truck', tint: 'tintSand' },
      { title: 'Planting and clean-ups', text: "I've been running plantation and cleanliness drives since I was nine. It started small and simply never stopped.", art: 'sapling', tint: 'tintMeadow' },
      { title: 'Rain on the main roads', text: 'When heavy rain floods the main roads, I help stranded bikers and two-wheeler riders get going again, or get safely off the road.', art: 'rain', tint: 'tintSky' },
      { title: 'Flood relief, Bengal', text: 'During COVID-19 a villager from a flood-hit village in Bengal reached out to us. With Tata Motors we got food and first aid kits through, and they still thank us for it.', art: 'relief', tint: 'tintSand' },
      { title: 'Period care drive, Surat', text: 'A sanitary pad distribution drive in Surat, putting period products straight into the hands of the women and girls who needed them.', art: 'care', tint: 'tintMeadow' },
      { title: 'Afternoons at an orphanage', text: 'I taught girls about their bodies and hygiene in plain, unembarrassed terms, and the rest of the time went to games.', art: 'class', tint: 'tintSky' },
    ],
  },

  // "Writing & posts" on the About page. Profiles without a real link are not shown.
  // To hide a post without deleting it, set hidden: true.
  writing: {
    profiles: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aryadadhich/' },
      { label: 'X (Twitter)', href: '[ADD: x.com profile URL]' },
      { label: 'Substack', href: '[ADD: substack URL]' },
    ],
    posts: [
      // { platform: 'LinkedIn', title: 'Post title', date: 'Nov 2026', text: 'One line about it', href: 'https://…', hidden: false },
    ],
  },

  // ── Trekking page ──────────────────────────────────────────────────────────
  trekking: {
    intro: 'I have completed multiple high-altitude treks, reaching up to 15,000 ft. They take sustained endurance, patience and disciplined preparation, which is most of what good engineering takes too.',
    photos: [
      { src: 'assets/trek-01.jpg', alt: 'Arya standing in a high-altitude valley with snow peaks behind', caption: '' },
      // { src: 'assets/trek-02.jpg', alt: '…', caption: '…' },
    ],
    // Each expedition: a line or two and its photos. Put photos in assets/treks/<folder>/ and list them in `photos`.
    expeditions: [
      { name: 'Spiti Valley', where: 'Lahaul & Spiti, Himachal Pradesh', altitude: 'up to 4,587 m (15,049 ft) at Komic', when: '2026', folder: 'spiti-valley',
        text: 'A high cold desert of mud-walled villages and cliff-top monasteries, where even the road climbs past 4,500 m. Thin air, enormous skies, very little green.', photos: [
          { src: 'assets/treks/spiti-valley/01.jpg', alt: "At the Komic sign: highest village with a motorable road, 4,587 m", caption: 'Komic, 4,587 m' },
          { src: 'assets/treks/spiti-valley/02.jpg', alt: "Standing above a road that winds through snow-streaked Spiti mountains", caption: 'The road up' },
          { src: 'assets/treks/spiti-valley/03.jpg', alt: "In a checked shawl, with Key Monastery on its hill behind", caption: 'Key Monastery' },
        ] },
      { name: 'Miyar Valley Trek', where: 'Lahaul, Himachal Pradesh', altitude: '~4,000 m (13,100 ft)', when: '2025', folder: 'miyar-valley',
        text: 'A remote, S-shaped valley between the Pir Panjal and Zanskar ranges: wildflower meadows, braided glacial streams, and hardly another trekker on the trail.', photos: [
          { src: 'assets/treks/miyar-valley/01.jpg', alt: "Drinking straight from a clear glacial stream in Miyar Valley", caption: 'Glacier water' },
          { src: 'assets/treks/miyar-valley/02.jpg', alt: "Arya in a wide green meadow, mountains closing in at the end of the valley", caption: 'The open valley' },
          { src: 'assets/treks/miyar-valley/03.jpg', alt: "Arya with a backpack on the trail, the valley and its stream below", caption: 'On the trail' },
        ] },
      { name: 'Reverse Waterfall Hike', where: 'Naneghat, near Junnar, Maharashtra', altitude: '854 m (2,800 ft)', when: '2025', folder: 'reverse-waterfall',
        text: 'In the monsoon the wind at Naneghat blows hard enough to throw the waterfall back up the cliff. A short climb through the Western Ghats to watch water fall upwards.', photos: [
          { src: 'assets/treks/reverse-waterfall/01.jpg', alt: "Arya jumping with arms wide in a green monsoon meadow at Naneghat", caption: 'Monsoon green' },
          { src: 'assets/treks/reverse-waterfall/02.jpg', alt: "A group sitting together on wet rocks in the mist", caption: 'The whole crew' },
          { src: 'assets/treks/reverse-waterfall/03.jpg', alt: "Friends walking through fog past a bare tree", caption: 'Into the mist' },
        ] },
      { name: 'Sar Pass Trek', where: 'Parvati Valley, Kullu, Himachal Pradesh', altitude: '4,200 m (13,800 ft)', when: '2024', folder: 'sar-pass',
        text: 'From Kasol up through forest, mountain villages and snowfields to a 4,200 m pass, then a long slide down the snow on the other side.', photos: [
          { src: 'assets/treks/sar-pass/01.jpg', alt: "Arya in a beanie and down jacket, snow peaks behind", caption: 'Snow peaks' },
          { src: 'assets/treks/sar-pass/02.jpg', alt: "Posing on a forest trail on the way up", caption: 'Through the forest' },
          { src: 'assets/treks/sar-pass/03.jpg', alt: "Arya with a trekking pole on a rocky ridge above the valleys", caption: 'Above the valley' },
        ] },
      { name: 'Lohagad & Visapur Fort Hike', where: 'Near Lonavala, Pune district, Maharashtra', altitude: '1,084 m (3,556 ft) at Visapur', when: '2014', folder: 'lohagad-visapur',
        text: 'Twin Maratha hill forts joined by a ridge in the Sahyadris. Old stone gateways, monsoon mist, and wide views over the valleys below.', photos: [
          { src: 'assets/treks/lohagad-visapur/01.jpg', alt: "A line of hikers climbing a grassy slope", caption: 'Up the slope' },
          { src: 'assets/treks/lohagad-visapur/02.jpg', alt: "The group resting on the old fort wall", caption: 'On the fort walls' },
          { src: 'assets/treks/lohagad-visapur/03.jpg', alt: "The group in a carved stone gateway of the fort", caption: 'At the gate' },
          { src: 'assets/treks/lohagad-visapur/04.jpg', alt: "Walking through the hills with the sun low behind", caption: 'Heading home' },
        ] },
      { name: 'Aravalli Ranges Hike', where: 'Aravalli Range, Rajasthan', altitude: '', when: '2012', folder: 'aravalli',
        text: 'The earliest hike on this list, in one of the oldest mountain ranges on Earth.', photos: [] },
    ],
  },

  // ── Experience ─────────────────────────────────────────────────────────────
  // Shown in this order along the trail (oldest first, current role last).
  timeline: [
    {
      kind: 'Education',
      title: 'Integrated MTech, Computer Science Engineering',
      org: 'Vellore Institute of Technology',
      short: 'VIT', // label on the home trail
      when: '2019 – 2024',
      where: '',
      tint: 'tintSand',
      points: [
        'Specialisation in Business Analytics. CGPA 8.12 / 10.',
        'Coursework: Machine Learning, Deep Learning, Computer Vision, NLP, Big Data Analytics, NoSQL Databases, Statistical Analysis.',
      ],
      tags: [],
    },
    {
      kind: 'Internship',
      title: 'AI/ML Intern',
      org: 'Marico Limited',
      when: 'Jan 2024 – Jul 2024',
      where: 'Mumbai · Hybrid',
      tint: 'tintMeadow',
      points: [
        'Deployed an SSD object detection model identifying over 50 SKUs on retail shelves, trained on about 2,000 annotated images per SKU category.',
        'Built the analytics pipeline and real-time dashboard used by the Modern Trade team, with Spark and Hadoop for large-scale processing.',
        'Built linear and multilevel regression models linking trade offers to sales volume, feeding spend allocation recommendations.',
      ],
      tags: ['TensorFlow', 'PyTorch', 'Spark', 'Hadoop', 'Scikit-learn'],
    },
    {
      kind: 'Role',
      title: 'Data Engineer',
      org: 'ZS Associates',
      when: 'Jan 2025 – Apr 2026',
      where: 'Pune, India',
      tint: 'tintSky',
      points: [
        'Designed and maintained scalable pipelines across the full data lifecycle: Landing → Standardised → Normalised → MDM.',
        'Ran impact analysis and data quality checks with SQL validation scripts and Python automation, resolving bad attributes before they reached downstream systems.',
        'Supported production deployments and environment migrations, and translated business requirements into pipeline specifications with cross-functional teams.',
      ],
      tags: ['Python', 'SQL (Athena)', 'AWS S3', 'Glue', 'EMR', 'Airflow', 'Git'],
    },
  ],

  // Each block is shown as its own card. Optional per block: tint: 'tintSky' | 'tintMeadow' | 'tintSand' | 'paperDeep'.
  extras: [
    {
      heading: 'Achievements',
      items: [
        { title: 'Finalist, Rakuten RAKATHON', meta: 'Chennai · Jul 2022', text: 'Led a team of 4 to the top 100 on the Cloud technologies theme, with a dynamic video scaling solution powered by deep neural networks that adapts quality to network conditions and device constraints.' },
      ],
    },
    {
      heading: 'Leadership',
      items: [
        { title: 'General Secretary, Dramatics Club, VIT', meta: 'Chennai', text: 'Led a team of 20+ across direction, screenwriting and rehearsals for full-scale productions, and represented VIT at inter-collegiate theatre festivals at IITs and NITs.' },
      ],
    },
    {
      heading: 'Volunteering',
      items: [
        { title: 'Volunteer, Helphen India', meta: 'Tamil Nadu / Bengal · during COVID-19', text: 'Worked on the Period Sanity Drive for menstrual hygiene access, and coordinated a cross-state flood relief effort with Tata Motors, delivering first aid kits and food supplies funded by a public donation drive.' },
      ],
    },
    {
      heading: 'Certifications',
      items: [
        { title: 'Getting Started with Data Science Enterprise', meta: 'IBM SkillsBuild', text: '' },
        { title: 'Python for Machine Learning', meta: 'Kaggle', text: '' },
        { title: 'Pandas', meta: 'Kaggle', text: '' },
      ],
    },
  ],
};
