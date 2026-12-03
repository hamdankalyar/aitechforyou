export const module1 = {
  title: "What is AI?",
  lessons: [
    {
      title: "Week 1 Introduction",
      slug: "week-1-introduction",
      lectureId: "SRwLN",
      videoMinutes: 9,
      excerpt: "What does a spam filter have in common with a speech recognizer?",
      sections: [
        {
          heading: "Narrow, generative and general AI",
          paragraphs: [
            "**Artificial narrow intelligence (ANI)** specializes in a task such as filtering spam.",
            "**Generative AI** produces content in response to a prompt.",
            "**Generated content** can take the form of text, images or sound.",
            "**Artificial general intelligence (AGI)** would handle the range of intellectual tasks a person can perform.",
          ],
        },
        {
          heading: "Where AI creates value",
          paragraphs: [
            "**Speech recognition** turns a recording into words someone can use.",
            "**Retailers** can use predictions to decide which products to recommend.",
            "**A haircut** challenges a robot because the required movements vary with the hairstyle.",
            "**McKinsey’s 2023 study** estimated trillions of dollars in potential annual value from generative AI alone.",
            "**Project selection** starts with understanding the limits of a particular system.",
            "**Social effects** include changes to jobs and decisions about people.",
          ],
          blocks: [{ type: "link" as const, text: "Read McKinsey’s 2023 economic analysis", href: "https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier" }],
        },
      ],
    },
    {
      title: "Machine Learning",
      slug: "machine-learning",
      lectureId: "5TPFo",
      videoMinutes: 9,
      excerpt: "Follow an email from a labeled example to a spam prediction.",
      sections: [
        {
          heading: "Learning a mapping",
          paragraphs: [
            "**Supervised learning** learns a relationship from examples with known answers.",
            "**Input** can be the text of an email.",
            "**Label** records whether a reviewer marked that email as spam.",
            "**A binary label** can encode spam as 1 and ordinary mail as 0.",
            "**Prediction** is the model’s answer for a new message.",
            "**Speech recognition** pairs recorded speech with written words.",
            "**Machine translation** pairs a passage with its equivalent in another language.",
            "**Ad selection** can use a viewer’s past clicks to predict interest in an ad.",
            "**Visual inspection** pairs a product photograph with a defect label.",
          ],
        },
        {
          heading: "Why scale matters",
          paragraphs: [
            "**Language models** can learn by predicting the next token in existing text.",
            "**Repeated prediction** extends a passage one token at a time.",
            "**Additional training** can shape how a model responds to instructions.",
            "**Training data** gives a large network more examples of the underlying pattern.",
            "**A small model** may stop improving even as its training set grows.",
            "**A larger model** can learn patterns the smaller model misses.",
            "**Computing power** makes it practical to train larger networks.",
          ],
        },
      ],
    },
    {
      title: "What is data?",
      slug: "what-is-data",
      lectureId: "dLSWR",
      videoMinutes: 11,
      excerpt: "See how the same housing records can answer different questions.",
      sections: [
        {
          heading: "Choosing inputs and answers",
          paragraphs: [
            "**One row** can describe one sale.",
            "**Features** can include floor area and bedroom count.",
            "**Target** can be the sale price of the home.",
            "**A buyer’s question** could instead use a budget to estimate an affordable floor area.",
          ],
        },
        {
          heading: "Collecting useful examples",
          paragraphs: [
            "**Manual labeling** can record whether a cat appears in each photo.",
            "**Observed behavior** can reveal which products visitors click.",
            "**Machine sensors** can record changes before a breakdown.",
            "**External datasets** can supply examples from a partner or a public collection.",
            "**License terms** govern how a downloaded collection can be reused.",
            "**Early feedback** helps the people collecting records choose useful measurements.",
            "**Sampling frequency** determines whether a sensor records a brief change before failure.",
            "**An early trial** can reveal whether years of stored readings contain any useful warning signal.",
          ],
        },
        {
          heading: "Checking the records",
          paragraphs: [
            "**Missing values** leave some observations incomplete.",
            "**Incorrect units** can turn a valid measurement into a misleading number.",
            "**A wrong label** supplies the wrong answer during training.",
            "**Structured data** uses consistent fields such as sale price.",
            "**Unstructured data** includes sound recordings and photographs.",
          ],
        },
      ],
    },
    {
      title: "The terminology of AI",
      slug: "the-terminology-of-ai",
      lectureId: "Q1EJD",
      videoMinutes: 10,
      excerpt: "A house-price predictor and a report on renovations can start from the same sales table.",
      sections: [
        {
          heading: "Two uses for one dataset",
          paragraphs: [
            "**Machine learning** can produce a tool that estimates a price for each new listing.",
            "**Data science** can uncover a relationship that informs a renovation decision.",
            "**A delivered prediction** can become a feature that customers use repeatedly.",
            "**Ad platforms** can use a model to estimate the chance of a click for each impression.",
            "**An analysis** can help a team decide what to investigate next.",
            "**An advertising sales team** could use spending patterns to identify an underserved industry.",
          ],
        },
        {
          heading: "How the terms fit",
          paragraphs: [
            "**Artificial intelligence** covers methods for tasks that require capabilities such as perception or reasoning.",
            "**Machine learning** is one family of methods within AI.",
            "**A neural network** combines many small calculations to learn a mapping.",
            "**Artificial neurons** are mathematical functions loosely inspired by biology.",
            "**Deep learning** uses networks with multiple layers.",
            "**Planning algorithms** also belong to AI and can work from explicitly defined rules.",
            "**Data science** overlaps with machine learning when analysts use models to investigate a question.",
          ],
        },
      ],
    },
    {
      title: "What makes an AI company?",
      slug: "what-makes-an-ai-company",
      lectureId: "KpuJd",
      videoMinutes: 7,
      excerpt: "Look for changes in how a company collects data and runs its work.",
      sections: [
        {
          heading: "Habits that change a business",
          paragraphs: [
            "**A/B testing** lets an online shop try two storefront designs with different visitors.",
            "**Purchase rate** can reveal which storefront design works better.",
            "**Short release cycles** let teams act on customer behavior quickly.",
            "**Decision authority** can move to the engineers and product managers closest to customer feedback.",
            "**Data acquisition** can be a reason to launch a new service.",
            "**Shared data** lets another team use records originally collected for one product.",
            "**Privacy commitments** limit which records teams can combine.",
            "**Automation opportunities** often become visible to the people doing a task.",
            "**Machine learning engineers** give product teams a specialist who can train models.",
          ],
        },
        {
          heading: "Building the capability",
          paragraphs: [
            "**Pilot projects** give colleagues a concrete example of what works.",
            "**An internal AI team** carries experience from one project to the next.",
            "**Training** helps employees propose and evaluate applications.",
            "**Strategy** directs investment toward an advantage the company can sustain.",
            "**Communication** explains the changes to people affected by them.",
          ],
        },
      ],
    },
    {
      title: "What machine learning can and cannot do",
      slug: "what-machine-learning-can-and-cannot-do",
      lectureId: "rv1fW",
      videoMinutes: 6,
      excerpt: "Compare spotting a scratch with guessing tomorrow’s share price.",
      sections: [
        {
          heading: "Is the answer visible in the input?",
          paragraphs: [
            "**Visual inspection** can work when a scratch is visible in a product photo.",
            "**Training examples** show the model which marks count as defects.",
            "**Ng’s one-second heuristic** asks whether a person can usually make the judgment in about a second.",
          ],
        },
        {
          heading: "Does the pattern hold up?",
          paragraphs: [
            "**Stock prices** depend on information absent from a short price history.",
            "**A different time window** can reverse the apparent trend in the same price history.",
            "**Historical fit** can look convincing even when future predictions are poor.",
            "**New inputs** can add predictive information that a price chart lacks.",
            "**Store foot traffic** might help estimate sales before a company reports them.",
            "**Unseen examples** reveal whether the system learned a repeatable pattern.",
            "**Data availability** limits feasibility even when the judgment itself is simple.",
          ],
        },
      ],
    },
    {
      title: "More examples of what machine learning can and cannot do",
      slug: "more-examples-of-what-machine-learning-can-and-cannot-do",
      lectureId: "9n83j",
      videoMinutes: 8,
      excerpt: "Detecting someone beside a road is easier than understanding what they mean by a gesture.",
      sections: [
        {
          heading: "Recognition and intent",
          paragraphs: [
            "**Vehicle detection** can use labeled boxes around cars in road images.",
            "**Gesture interpretation** depends on context beyond a person’s position.",
            "**A raised arm** might signal a turn or a request to stop.",
            "**Rare signals** give a model fewer examples of the intended action.",
            "**A safety-critical decision** needs evidence that the system handles unusual cases reliably.",
          ],
        },
        {
          heading: "Performance outside training",
          paragraphs: [
            "**A chest X-ray classifier** can learn from images labeled for pneumonia.",
            "**A diagnosis from textbooks alone** requires more than recognizing an image pattern.",
            "**Training conditions** determine which variations the model has seen.",
            "**An angled X-ray** may confuse a model trained on upright images.",
            "**Objects over the patient** can obscure familiar patterns in the image.",
            "**Representative testing** checks performance under the conditions of actual use.",
          ],
        },
      ],
    },
    {
      title: "Non-technical explanation of deep learning (Part 1, optional)",
      slug: "non-technical-explanation-of-deep-learning-part-1-optional",
      lectureId: "p457x",
      videoMinutes: 7,
      excerpt: "Use T-shirt sales to see what a neuron can learn from examples.",
      sections: [
        {
          heading: "One input and one prediction",
          paragraphs: [
            "**Price** is one input for predicting how many shirts will sell.",
            "**Observed sales** supply the target for each training example.",
            "**One neuron** can represent a simple demand curve.",
            "**Zero demand** is a natural floor for the estimated sales curve.",
          ],
        },
        {
          heading: "Combining signals",
          paragraphs: [
            "**Marketing spend** can influence how many shoppers know about it.",
            "**Fabric choice** can influence perceived quality.",
            "**A hidden layer** can combine several inputs into intermediate signals.",
            "**Affordability** could combine the shirt price with its shipping cost.",
            "**The output neuron** uses those signals to estimate sales.",
            "**Training** determines the intermediate calculations from examples.",
            "**Hidden signals** need no hand-written labels such as “affordability.”",
          ],
        },
      ],
    },
    {
      title: "Non-technical explanation of deep learning (Part 2, optional)",
      slug: "non-technical-explanation-of-deep-learning-part-2-optional",
      lectureId: "QGsla",
      videoMinutes: 4,
      excerpt: "Trace how a face photograph becomes numbers a network can use.",
      sections: [
        {
          heading: "From pixels to numbers",
          paragraphs: [
            "**A grayscale pixel** stores one brightness value.",
            "**A color pixel** typically stores red, green and blue values.",
            "**A 1,000-by-1,000 image** contains one million pixels.",
            "**A million color pixels** supply three million input values in an RGB image.",
          ],
        },
        {
          heading: "From numbers to a face",
          paragraphs: [
            "**Early layers** can respond to edges at different angles.",
            "**Middle layers** can combine edges into features such as an eye.",
            "**Later layers** can combine those features to distinguish faces.",
            "**Training** adjusts the feature detectors using errors in the final identity prediction.",
            "**The identity label** tells the network whose face appears in the picture.",
          ],
        },
      ],
    },
  ],
};
