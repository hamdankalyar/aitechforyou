export const module2 = {
  title: "Building AI Projects",
  lessons: [
    {
      title: "Week 2 Introduction",
      slug: "week-2-introduction",
      lectureId: "fsbCO",
      videoMinutes: 2,
      excerpt: "What would it take to move one promising idea into use?",
      sections: [
        {
          heading: "Planning the project",
          paragraphs: [
            "**Workflow** describes the steps between an idea and a result someone can use.",
            "**A birthday party** illustrates dependencies such as choosing a venue before sending invitations.",
            "**Selection** identifies a problem worth the team’s time.",
            "**A solo project** can use the same feasibility questions as a company project.",
            "**Execution** requires a team with access to relevant examples.",
          ],
        },
        {
          heading: "Choosing a deliverable",
          paragraphs: [
            "**A prediction tool** gives people an answer for each new input.",
            "**A data analysis** gives people evidence for a particular decision.",
          ],
        },
      ],
    },
    {
      title: "Workflow of a machine learning project",
      slug: "workflow-of-a-machine-learning-project",
      lectureId: "z6hU1",
      videoMinutes: 7,
      excerpt: "Follow a wake-word detector from recordings to mistakes in the field.",
      sections: [
        {
          heading: "Building a first version",
          paragraphs: [
            "**Collection** gathers recordings containing the wake word.",
            "**Negative examples** include ordinary speech without the wake word.",
            "**Training** adjusts a model to distinguish those two cases.",
            "**Early errors** guide repeated attempts to improve the model before deployment.",
            "**Evaluation** checks whether it recognizes clips it has never heard.",
          ],
        },
        {
          heading: "Learning after release",
          paragraphs: [
            "**Deployment** puts the detector in front of actual speakers.",
            "**An unfamiliar accent** can expose a gap in the recordings.",
            "**New examples** help the team address a recurring error.",
            "**Road images** follow a similar workflow with vehicle locations as labels.",
            "**A bounding box** marks each visible car in a training image.",
            "**A missed golf cart** suggests a category to include in the next training set.",
            "**Vehicle testing** requires safeguards before a model can influence driving decisions.",
          ],
        },
      ],
    },
    {
      title: "Workflow of a data science project",
      slug: "workflow-of-a-data-science-project",
      lectureId: "3VpZi",
      videoMinutes: 7,
      excerpt: "Use a mug shop’s checkout records to find a decision worth testing.",
      sections: [
        {
          heading: "Following a customer",
          paragraphs: [
            "**A sales funnel** tracks the steps from a product view to a purchase.",
            "**Event records** show how many shoppers reach each step.",
            "**A drop at checkout** gives the team a specific question to investigate.",
            "**Overseas orders** can reveal whether customers leave when international shipping appears.",
            "**Seasonality** offers one possible explanation for a change in orders.",
            "**A proposed change** turns an analytical finding into a business decision.",
            "**An upfront shipping estimate** gives the shop a specific checkout change to test.",
          ],
        },
        {
          heading: "Checking what changed",
          paragraphs: [
            "**New observations** show how customers behave after the change.",
            "**Factory batch records** can connect a broken mug to conditions during production.",
            "**Humidity** is one possible variable to investigate.",
            "**A firing log** can reveal whether dry clay cracks more often at a higher kiln temperature.",
            "**Follow-up analysis** checks whether an adjustment reduces breakage.",
          ],
        },
      ],
    },
    {
      title: "Every job function needs to learn how to use data",
      slug: "every-job-function-needs-to-learn-how-to-use-data",
      lectureId: "W0XsP",
      videoMinutes: 7,
      excerpt: "Find a prediction or a decision inside an ordinary working day.",
      sections: [
        {
          heading: "Examples across teams",
          paragraphs: [
            "**Sales teams** can rank leads by their likelihood of buying.",
            "**Factory teams** can use photos to flag defects for inspection.",
            "**Recruiters** can locate the stage where applicants leave the hiring process.",
            "**Résumé screening** can use past examples to prioritize candidates for a first interview.",
            "**Hiring models** need checks for differences in outcomes across groups.",
          ],
        },
        {
          heading: "Matching a tool to the task",
          paragraphs: [
            "**Marketing teams** can A/B test whether a different checkout button changes purchases.",
            "**Recommendation models** can choose items to display to a shopper.",
            "**Farm records** can help a grower decide when to plant.",
            "**Field cameras** can help equipment distinguish weeds from crops.",
            "**Targeted spraying** can reduce the amount of weed killer applied to a field.",
          ],
        },
      ],
    },
    {
      title: "How to choose an AI project (Part 1)",
      slug: "how-to-choose-an-ai-project-part-1",
      lectureId: "XkLrV",
      videoMinutes: 7,
      excerpt: "Look for one task where the team has both a business need and usable examples.",
      sections: [
        {
          heading: "Finding a candidate",
          paragraphs: [
            "**Domain experts** know which tasks consume time.",
            "**AI specialists** can assess whether those tasks can be modeled.",
            "**A support agent’s job** includes many distinct decisions.",
            "**Routing one message** is a narrower target than handling an entire customer case.",
            "**A recurring bottleneck** points to a problem with an identifiable beneficiary.",
            "**Assistance** can be valuable even when a person still makes the final decision.",
          ],
        },
        {
          heading: "Estimating the data need",
          paragraphs: [
            "**A common task** may already have suitable software or training examples.",
            "**Small datasets** can support some narrowly defined problems.",
            "**A defect pilot** can begin with a small collection of labeled product photos.",
            "**Rare search queries** may require a much larger collection to find enough examples.",
            "**A first experiment** shows which missing examples matter most.",
            "**Collection costs** include time spent labeling the examples.",
          ],
        },
      ],
    },
    {
      title: "How to choose an AI project (Part 2)",
      slug: "how-to-choose-an-ai-project-part-2",
      lectureId: "RmolZ",
      videoMinutes: 8,
      excerpt: "Before buying or building a model, decide how you would judge the investment.",
      sections: [
        {
          heading: "Testing a proposal",
          paragraphs: [
            "**Technical diligence** asks whether the required performance is achievable.",
            "**Data access** determines whether the team can run a meaningful test.",
            "**An engineering estimate** accounts for the time needed to integrate the system.",
            "**Staffing** depends on which skills the project needs during development.",
            "**Business diligence** estimates the value of a successful deployment.",
            "**Cost savings** can come from reducing time spent on manual inspection.",
            "**Revenue gains** can come from a service the company could not previously offer.",
            "**A financial estimate** tests whether those gains justify the cost of the project.",
            "**An ethical review** considers who might be harmed by the proposed use.",
          ],
        },
        {
          heading: "Choosing who builds it",
          paragraphs: [
            "**A standard capability** may already be available from a supplier.",
            "**A distinctive product feature** can justify developing expertise in-house.",
            "**Internal analysis** benefits from knowledge of how the business operates.",
            "**Maintenance costs** include keeping pace with improvements in outside tools.",
          ],
        },
      ],
    },
    {
      title: "Working with an AI team",
      slug: "working-with-an-ai-team",
      lectureId: "74dmT",
      videoMinutes: 8,
      excerpt: "Turn “find defective mugs” into a test an engineer and an inspector can both use.",
      sections: [
        {
          heading: "Agreeing on success",
          paragraphs: [
            "**An input photo** should match what the production camera captures.",
            "**An inspection label** records whether the mug meets the agreed standard.",
            "**A performance target** states how often predictions must meet that standard.",
            "**A training set** supplies examples for learning.",
            "**A development set** helps engineers choose among model versions.",
            "**A test set** measures the chosen version on held-out examples.",
            "**Acceptance criteria** can require at least 95 correct decisions per 100 test mugs.",
            "**Two correct decisions** out of three give a test accuracy of about 67 percent.",
            "**A larger test set** gives a steadier estimate of performance.",
          ],
        },
        {
          heading: "Investigating disagreement",
          paragraphs: [
            "**A tiny scratch** may divide experienced inspectors.",
            "**Labeling guidance** specifies how reviewers should handle borderline cases.",
            "**Image quality** limits which defects anyone can see.",
            "**An incorrect inspection label** can make a correct prediction count as a test error.",
            "**Too few training examples** can leave common defect types underrepresented.",
            "**Human disagreement** helps explain why perfect accuracy may be unrealistic.",
          ],
        },
      ],
    },
    {
      title: "Technical tools for AI teams (optional)",
      slug: "technical-tools-for-ai-teams-optional",
      lectureId: "sSmkE",
      videoMinutes: 6,
      excerpt: "See which tools train a model and where the finished system can run.",
      sections: [
        {
          heading: "Software and hardware",
          paragraphs: [
            "**Frameworks** such as PyTorch provide tools for training neural networks.",
            "**GitHub** hosts implementations that other teams can inspect and reuse.",
            "**arXiv** hosts research papers describing new methods.",
            "**License terms** determine how a team may use someone else’s code.",
            "**CPUs** handle general-purpose computation.",
            "**GPUs** can perform many of the calculations in network training in parallel.",
            "**Tensor processing units** are chips designed for machine learning workloads.",
          ],
        },
        {
          heading: "Where computation happens",
          paragraphs: [
            "**Cloud infrastructure** lets a team rent computing capacity.",
            "**On-premises servers** run on equipment operated by the organization.",
            "**Edge processing** runs a model close to the sensor that collects the input.",
            "**Local decisions** can reduce the delay of a network round trip.",
            "**Edge filtering** can reduce the volume of sensor data sent over a network.",
          ],
        },
      ],
    },
  ],
};
