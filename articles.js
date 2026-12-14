/*
  ADDING AN ARTICLE:
  1. Duplicate one article object below, including the comma between objects.
  2. Give it a unique id, title, category, date, readingTime and excerpt.
  3. Set featured: true to show it in the featured section.
  4. Write paragraphs in the body array. Use { heading: "..." } for section headings.
  5. Add source references in the references array.
  Keep sources accurate and check links before publishing.
*/
const articles = [
  {
    id: "movement-learning",
    title: "Does movement help us learn?",
    category: "Cognition & Learning",
    date: "12 December 2026",
    readingTime: 5,
    featured: true,
    excerpt: "A look at the relationship between physical activity, attention and the processes involved in learning.",
    body: [
      { heading: "Movement and the learning process" },
      "Physical activity is often discussed in relation to physical health, but it may also have a role in how people think and learn. Research has explored associations between movement, attention, memory and aspects of executive function.",
      "These relationships are not necessarily simple. The type, intensity and timing of activity can matter, and findings from one study should not automatically be applied to every person or learning situation.",
      { heading: "What does the evidence suggest?" },
      "Some research suggests that a bout of physical activity can be followed by short-term changes in aspects of cognitive performance. Other studies examine longer-term associations between regular activity and cognitive development. It is important to distinguish an association from proof that one factor directly causes another.",
      "For students, this raises useful questions: could movement breaks support attention? Does the effect differ by age or activity type? How should researchers measure learning rather than relying only on self-reported concentration?",
      { heading: "A question worth exploring" },
      "Rather than treating exercise as a guaranteed way to improve grades, it is more useful to understand movement as one part of a wider environment that supports learning: sleep, teaching quality, motivation, health and opportunities to be active all matter."
    ],
    references: [
      { label: "Donnelly, J. E., et al. (2016). Physical Activity, Fitness, Cognitive Function, and Academic Achievement in Children: A Systematic Review. Medicine & Science in Sports & Exercise.", url: "https://doi.org/10.1249/MSS.0000000000000901" },
      { label: "World Health Organization. (2020). WHO Guidelines on Physical Activity and Sedentary Behaviour.", url: "https://www.who.int/publications/i/item/9789240015128" }
    ]
  },
  {
    id: "adolescent-brain",
    title: "Understanding the developing teenage brain",
    category: "Adolescent Development",
    date: "08 December 2026",
    readingTime: 6,
    featured: true,
    excerpt: "Adolescence is a period of continued development, adaptation and opportunity—not simply a transition between childhood and adulthood.",
    body: [
      { heading: "Development, not a finished product" },
      "Adolescence is a period of substantial change. The brain continues to develop through the teenage years and beyond, while experience, learning and social environments help shape development.",
      "It is tempting to describe the teenage brain using simple labels. In reality, development is complex and varies between individuals. No single brain scan or age can explain a young person's behaviour.",
      { heading: "Why context matters" },
      "Family relationships, peers, education, culture, sleep and opportunities for independence all contribute to the environments in which adolescents develop. Psychological research increasingly considers these interacting influences rather than looking at biology in isolation.",
      { heading: "A balanced perspective" },
      "Understanding adolescent development should not mean dismissing young people's decisions or assuming that all teenagers behave in the same way. It offers a framework for considering how experience, context and ongoing development interact."
    ],
    references: [
      { label: "National Academies of Sciences, Engineering, and Medicine. (2019). The Promise of Adolescence: Realizing Opportunity for All Youth.", url: "https://doi.org/10.17226/25388" },
      { label: "UNICEF. Adolescent development and participation.", url: "https://www.unicef.org/adolescence" }
    ]
  },
  {
    id: "team-sport",
    title: "The social side of team sport",
    category: "Sport & Psychology",
    date: "02 December 2026",
    readingTime: 4,
    featured: false,
    excerpt: "Team sport creates social environments in which cooperation, communication and belonging can be practised.",
    body: [
      { heading: "More than physical activity" },
      "Team sport is not only a setting for physical movement. It also brings people together around shared goals, rules and challenges. Players may need to communicate, coordinate decisions and respond to changing situations.",
      { heading: "Belonging and relationships" },
      "A supportive team environment can provide opportunities for friendship and a sense of belonging. However, experiences differ: coaching style, inclusion, team culture and peer relationships can shape whether participation feels positive.",
      { heading: "The importance of the environment" },
      "It is therefore too simplistic to assume that sport is automatically beneficial for everyone. Accessible, respectful and well-organised environments are important. The social experience of participation deserves as much attention as the activity itself."
    ],
    references: [
      { label: "Eime, R. M., et al. (2013). A systematic review of the psychological and social benefits of participation in sport for children and adolescents. International Journal of Behavioral Nutrition and Physical Activity.", url: "https://doi.org/10.1186/1479-5868-10-98" }
    ]
  }
];