export const module3 = {
  title: "Building AI In Your Company",
  lessons: [
    {
      title: "Week 3 Introduction",
      slug: "week-3-introduction",
      lectureId: "uSRKL",
      videoMinutes: 3,
      excerpt: "How does a team move from a single model to a working product?",
      sections: [
        {
          heading: "Inside a product",
          paragraphs: [
            "**A smart speaker** uses several components to respond to one request.",
            "**A self-driving car** combines information from multiple sensors.",
            "**Specialist roles** divide responsibility for different parts of a system.",
          ],
        },
        {
          heading: "Across an organization",
          paragraphs: [
            "**A sequence of projects** lets an organization build on earlier experience.",
            "**Nonprofits and public agencies** can use the same approach to improve their services.",
            "**An initial pilot** gives a small team a concrete place to start.",
            "**A longer-term plan** identifies expertise the organization will need beyond its first project.",
          ],
        },
      ],
    },
    {
      title: "Case study: Smart speaker",
      slug: "case-study-smart-speaker",
      lectureId: "ahvm7",
      videoMinutes: 9,
      excerpt: "Follow a spoken timer request from the microphone to the alarm.",
      sections: [
        {
          heading: "Understanding a request",
          paragraphs: [
            "**A wake-word detector** listens for the phrase that activates the speaker.",
            "**The trigger output** is a yes-or-no decision for a stretch of audio.",
            "**Speech recognition** turns the following audio into text.",
            "**Intent detection** identifies the requested action.",
            "**A paraphrase** such as “make me laugh” can map to the same intent as “tell me a joke.”",
            "**Duration extraction** finds the time interval in the request.",
            "**The highlighted duration (7:09)** stays the same when the timer request is rephrased.",
          ],
        },
        {
          heading: "Carrying it out",
          paragraphs: [
            "**Timer software** schedules an alarm using the extracted duration.",
            "**A joke request** routes to a different piece of software.",
            "**Supported actions** depend on which services the product team has built.",
            "**An AI pipeline** passes each stage’s output to the next component.",
            "**A wrong intent** can send an accurate transcript to the wrong service.",
          ],
        },
      ],
    },
    {
      title: "Case study: Self-driving car",
      slug: "case-study-self-driving-car",
      lectureId: "lekja",
      videoMinutes: 6,
      excerpt: "Trace the decisions between a road image and a steering command.",
      sections: [
        {
          heading: "Sensing the road",
          paragraphs: [
            "**Cameras** capture lane markings and traffic lights.",
            "**Radar** can measure the motion of nearby objects.",
            "**Lidar** measures distances using reflected light.",
            "**GPS** supplies an estimate of the car’s position.",
            "**Inertial sensors** measure changes in motion and orientation.",
            "**Localization** estimates where the car is on its map.",
          ],
        },
        {
          heading: "Choosing a movement",
          paragraphs: [
            "**Perception** identifies objects such as pedestrians.",
            "**Lane detection** identifies where the vehicle can travel on the roadway.",
            "**Prediction** estimates where another road user may move next.",
            "**Cars and pedestrians (4:52)** have separate trajectory predictions in the diagram.",
            "**Lane and traffic-light detections (4:52)** feed the planner directly.",
            "**Planning** selects a path given the estimated surroundings.",
            "**A parked vehicle** may require a different path from a vehicle waiting at a light.",
            "**Control** translates that path into steering and speed adjustments.",
          ],
        },
      ],
    },
    {
      title: "Example roles of an AI team",
      slug: "example-roles-of-an-ai-team",
      lectureId: "FlPw6",
      videoMinutes: 9,
      excerpt: "Identify who turns raw records into a model that people can actually use.",
      sections: [
        {
          heading: "Building the system",
          paragraphs: [
            "**Software engineers** build the application around the model.",
            "**Machine learning engineers** train models for a chosen task.",
            "**Researchers** investigate new learning methods.",
            "**Applied scientists** adapt research ideas to practical problems.",
            "**Role titles** vary between organizations even when the underlying work is similar.",
          ],
        },
        {
          heading: "Making the work usable",
          paragraphs: [
            "**Data engineers** build systems that reliably deliver large volumes of records.",
            "**Secure storage (4:30)** appears alongside access and cost in the data engineer’s responsibilities.",
            "**Data scientists** analyze those records to inform decisions.",
            "**Product managers** define what users need from the finished system.",
            "**Technical feasibility** helps the product manager decide which features to promise.",
            "**A small team** can have one person cover several roles.",
          ],
        },
        {
          heading: "Why data engineering becomes a separate role",
          paragraphs: [
            "**A gigabyte** contains 1,000 megabytes in decimal units.",
            "**A terabyte** contains 1,000 gigabytes.",
            "**A petabyte** contains 1,000 terabytes.",
            "**Vehicle sensors** can generate gigabytes of readings in a minute of driving.",
            "**Storage design** determines how cheaply engineers can retrieve the records they need.",
          ],
        },
      ],
    },
    {
      title: "AI Transformation Playbook (Part 1)",
      slug: "ai-transformation-playbook-part-1",
      lectureId: "02931",
      videoMinutes: 10,
      excerpt: "Use an achievable first project to earn the support for a second one.",
      sections: [
        {
          heading: "Pilots and shared expertise",
          paragraphs: [
            "**An early pilot** should have a credible chance of succeeding.",
            "**Ng’s suggested pilot window** is six to twelve months for a visible result.",
            "**A visible result** helps another team see the value of trying a project.",
            "**Speech recognition** gave other teams at Google an early demonstration of deep learning.",
            "**An internal AI team** can transfer lessons between business units.",
            "**Embedded specialists** can work alongside department experts while sharing tools with the central team.",
            "**The organization chart (6:06)** connects one AI team to three business units.",
            "**Central funding** can support capabilities that several departments will use.",
          ],
        },
        {
          heading: "Training for different roles",
          paragraphs: [
            "**Executives** need enough context to make investment decisions.",
            "**Project leaders** need to recognize feasible projects and track progress.",
            "**Engineers** need hands-on experience with model development.",
            "**Internal training** can grow a team when experienced hires are scarce.",
            "**The learning officer (9:17)** can assemble existing courses into a training program.",
            "**Pilot work and training** can overlap while the organization builds its team.",
          ],
        },
        {
          heading: "How much training to budget",
          paragraphs: [
            "**Senior leaders** might start with about four hours on decisions involving AI.",
            "**Division leaders** might need at least twelve hours to learn how to manage projects.",
            "**Software engineers** might need a hundred hours or more to build practical skills.",
            "**These estimates** help plan training time without treating attendance as proof of skill.",
          ],
        },
      ],
    },
    {
      title: "AI Transformation Playbook (Part 2)",
      slug: "ai-transformation-playbook-part-2",
      lectureId: "kSWz6",
      videoMinutes: 14,
      excerpt: "Use pilot results to choose a strategy and explain it to the people affected.",
      sections: [
        {
          heading: "Building an advantage",
          paragraphs: [
            "**Pilot evidence** grounds a strategy in what the organization can deliver.",
            "**Industry expertise** can reveal applications a general technology firm might overlook.",
            "**A crop identifier** can begin with photographs collected in local fields.",
            "**Product use** can supply additional examples for improving predictions.",
            "**A better crop detector** can attract more growers who supply new field examples.",
            "**The circular arrow (5:50)** shows how examples from one round of product use can improve the next round.",
            "**A shared data warehouse** can make relevant records accessible across departments.",
            "**Linked complaints** can connect a fault reported months later to conditions on a production line.",
            "**Network effects** arise when participation makes a service more valuable to other users.",
            "**A ride platform** becomes more useful to passengers as more drivers participate.",
            "**A low-cost business** can prioritize applications that reduce the cost of delivering its service.",
          ],
        },
        {
          heading: "Explaining the strategy",
          paragraphs: [
            "**Employees** need to understand how their work may change.",
            "**Customers** need guidance when a familiar product starts behaving differently.",
            "**Investors** need a credible account of how a project creates value.",
            "**Regulators** need to understand how a new application affects the public.",
            "**Prospective hires** can judge whether the organization offers meaningful AI work.",
          ],
        },
      ],
    },
    {
      title: "AI pitfalls to avoid",
      slug: "ai-pitfalls-to-avoid",
      lectureId: "eXtxa",
      videoMinutes: 3,
      excerpt: "Recognize five ways an early AI effort can lose momentum.",
      sections: [
        {
          heading: "Setting expectations",
          paragraphs: [
            "**Feasibility checks** keep a proposal within the limits of the available technology.",
            "**Business partners** help engineers choose a problem worth solving.",
            "**Repeated trials** give engineers room to learn from a disappointing first model.",
          ],
        },
        {
          heading: "Planning the work",
          paragraphs: [
            "**Project milestones** should measure progress on the model’s actual performance target.",
            "**The planning checklist (2:19)** gives the AI team a role in setting deadlines and choosing success measures.",
            "**An existing team** can begin a manageable pilot while specialist hiring continues.",
          ],
        },
      ],
    },
    {
      title: "Taking your first step in AI",
      slug: "taking-your-first-step-in-ai",
      lectureId: "5aOMz",
      videoMinutes: 4,
      excerpt: "Choose a first step that fits the people and resources already available.",
      sections: [
        {
          heading: "Starting with colleagues",
          paragraphs: [
            "**Shared learning** gives colleagues a common vocabulary.",
            "**A reading group (2:33)** gives colleagues a concrete way to begin before choosing a pilot.",
            "**A brainstorming session** can uncover a persistent problem in one department.",
            "**A first pilot** can target a single decision in one department.",
            "**A colleague who knows machine learning** may have enough experience to run a first trial.",
          ],
        },
        {
          heading: "Finding support",
          paragraphs: [
            "**An AI lead** can coordinate efforts across several teams.",
            "**A board discussion** can ask where better predictions would make the organization more effective.",
            "**A practical demonstration** gives that discussion a result people can examine.",
          ],
        },
      ],
    },
    {
      title: "Survey of major AI application areas (optional)",
      slug: "survey-of-major-ai-application-areas-optional",
      lectureId: "dJEM7",
      videoMinutes: 17,
      excerpt: "Match the type of input to the kind of result an application needs.",
      sections: [
        {
          heading: "Computer vision",
          paragraphs: [
            "**Image classification** assigns a category to a picture.",
            "**Face recognition** can identify a registered user at a device.",
            "**The check mark (2:03)** shows that a new photo can match an earlier registration photo of the same person.",
            "**Object detection** locates individual objects within the picture.",
            "**Segmentation** marks the pixels that belong to each object.",
            "**Tracking** follows the same object across video frames.",
          ],
        },
        {
          heading: "Language and speech",
          paragraphs: [
            "**Text classification** can assign a support request to a department.",
            "**Sentiment analysis** can classify a restaurant review as favorable or unfavorable.",
            "**Information retrieval** finds documents relevant to a search query.",
            "**Entity recognition** identifies names or places in a sentence.",
            "**The red outlines (7:38)** mark two people in the sample sentence.",
            "**The blue outline (7:38)** marks Buckingham Palace as a place in that same sentence.",
            "**Machine translation** expresses a passage in a different language.",
            "**Speech recognition** produces words from audio.",
            "**Wake-word detection** recognizes the phrase that activates a voice assistant.",
            "**Speaker identification** estimates who is speaking.",
            "**Speech synthesis** produces audio from text.",
          ],
        },
        {
          heading: "Generation, robotics and tables",
          paragraphs: [
            "**Text generation** can produce a draft summary.",
            "**Image generation** turns a description into a picture.",
            "**Audio generation** can produce a drum track from a description of the desired beat.",
            "**Robot perception** estimates what surrounds a machine.",
            "**Motion planning** chooses a path through that environment.",
            "**Control** moves the machine along the selected path.",
            "**Structured records** can support predictions such as the likelihood of a purchase.",
          ],
        },
      ],
    },
    {
      title: "Survey of major AI techniques (optional)",
      slug: "survey-of-major-ai-techniques-optional",
      lectureId: "qxMIm",
      videoMinutes: 15,
      excerpt: "Choose a learning method by asking what feedback the system receives.",
      sections: [
        {
          heading: "Learning from data",
          paragraphs: [
            "**Supervised learning** uses examples paired with target answers.",
            "**Unsupervised learning** looks for structure in examples without target answers.",
            "**Clustering** can group shoppers with similar purchasing habits.",
            "**Basket size** might separate bulk buyers from shoppers who buy a single packet.",
            "**The chip-sales plot (2:31)** places packet count on the horizontal axis and price per packet on the vertical axis.",
            "**The lower-right cluster (2:31)** groups larger purchases of cheaper packets.",
            "**Transfer learning** reuses knowledge from an earlier task.",
            "**A golf-cart detector** can start from a model trained to recognize cars.",
            "**Shared features** such as wheels can reduce the number of new examples needed.",
            "**The transfer example (7:04)** pairs 100,000 car images with just 100 golf-cart images.",
          ],
        },
        {
          heading: "Learning through interaction",
          paragraphs: [
            "**Reinforcement learning** uses rewards to guide a sequence of actions.",
            "**A reward signal** scores the outcome of an action.",
            "**Simulation** lets a controller practice before it operates a real machine.",
            "**A simulated helicopter** can earn a reward for staying level during a turn.",
          ],
        },
        {
          heading: "Generating examples and organizing facts",
          paragraphs: [
            "**A generative adversarial network (GAN)** trains a generator using feedback from a discriminator.",
            "**A discriminator** learns to distinguish generated examples from training examples.",
            "**A trained generator** can create a face belonging to a fictional person.",
            "**Knowledge graphs** represent relationships among entities such as people and places.",
            "**A hotel search** can use stored relationships between properties and nearby airports.",
            "**The hotel record (14:06)** stores Wi-Fi and pool availability as separate yes-or-no fields.",
          ],
          blocks: [
            { type: "link" as const, text: "Karras and colleagues on the generated portraits", href: "https://arxiv.org/abs/1710.10196" },
          ],
        },
      ],
    },
  ],
};
