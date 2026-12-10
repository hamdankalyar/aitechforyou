export const module4 = {
  title: "AI and Society",
  lessons: [
    {
      title: "Week 4 Introduction",
      slug: "week-4-introduction",
      lectureId: "CSHbd",
      videoMinutes: 3,
      excerpt: "Who experiences the consequences when a system makes a decision?",
      sections: [
        {
          heading: "Decisions that affect people",
          paragraphs: [
            "**Bias** can make a system less reliable for some groups.",
            "**A builder’s responsibility** includes asking who bears the cost of a mistaken decision.",
            "**Misuse** can turn a useful capability against the people it affects.",
            "**Adversarial inputs** can undermine confidence in a prediction.",
            "**Spam filtering** illustrates a setting where people have an incentive to mislead a model.",
          ],
        },
        {
          heading: "Economic questions",
          paragraphs: [
            "**Local industries** influence how an economy can benefit from AI.",
            "**Job design** shapes which tasks change when a new tool arrives.",
            "**The ethics bracket (2:10)** connects the limits of a model to its effects on workers and economies.",
          ],
        },
      ],
    },
    {
      title: "A realistic view of AI",
      slug: "a-realistic-view-of-ai",
      lectureId: "BYHnY",
      videoMinutes: 7,
      excerpt: "A correct prediction can still leave its user asking why.",
      sections: [
        {
          heading: "Judging a capability",
          paragraphs: [
            "**A demonstrated task** gives people something specific to evaluate.",
            "**General intelligence** is a separate question from success on a narrow task.",
            "**Ng’s longer-term outlook** distinguishes steady progress on specific tasks from forecasts of machine sentience.",
            "**Speculation** can divert attention from problems people already face.",
          ],
        },
        {
          heading: "Explaining a decision",
          paragraphs: [
            "**A black-box model** offers little visibility into how it reached an answer.",
            "**A highlighted image region** can show which area influenced a visual prediction.",
            "**A chest-image heatmap** lets a clinician check where a model found evidence of a lung problem.",
            "**The warm patch (4:24)** appears on the viewer’s left over the patient’s right lung.",
            "**An explanation** can help an inspector investigate an unexpected rejection.",
            "**Debugging** becomes easier when reviewers can spot an irrelevant feature influencing a result.",
            "**Trust** depends partly on whether a user can evaluate the system’s reasoning.",
          ],
          blocks: [
            { type: "link" as const, text: "CheXNet research cited on the X-ray slide", href: "https://arxiv.org/abs/1711.05225" },
            { type: "link" as const, text: "Chest X-ray dataset study cited on the slide", href: "https://arxiv.org/abs/1705.02315" },
          ],
        },
      ],
    },
    {
      title: "Discrimination / Bias",
      slug: "discrimination-bias",
      lectureId: "r8dGg",
      videoMinutes: 9,
      excerpt: "Look for unequal outcomes hidden by a single accuracy score.",
      sections: [
        {
          heading: "Where bias enters",
          paragraphs: [
            "**Text collections** can contain stereotypes about occupations.",
            "**Word representations** can learn associations from those texts.",
            "**A word embedding** assigns numbers to a word based on how it appears in text.",
            "**An occupation analogy** can reproduce a gender stereotype present in those texts.",
            "**The first offset (4:12)** moves two units right and one up from “man” to “computer programmer.”",
            "**The parallel offset (4:12)** starts at “woman” and ends at (4, 4).",
            "**The crossed-out label (4:12)** marks “homemaker” as the model’s biased answer.",
            "**Underrepresentation** gives a model fewer examples of some people.",
            "**A face classifier** can have different error rates across skin tones.",
            "**Lending decisions** can expose borrowers from different groups to different interest rates.",
          ],
          blocks: [
            { type: "link" as const, text: "Bolukbasi and colleagues on bias in word embeddings", href: "https://arxiv.org/abs/1607.06520" },
          ],
        },
        {
          heading: "Finding and reducing harm",
          paragraphs: [
            "**Group-level evaluation** measures who experiences the errors.",
            "**Broader representation** can address gaps in the training examples.",
            "**Debiasing an embedding** can reduce a particular association in its numerical representation.",
            "**Audits** can reveal unfair behavior after deployment.",
            "**Diverse reviewers** can spot harms that a narrower group overlooks.",
          ],
        },
      ],
    },
    {
      title: "Adversarial attacks on AI",
      slug: "adversarial-attacks-on-ai",
      lectureId: "RgA2q",
      videoMinutes: 8,
      excerpt: "Understand why a confident image label can change when a scene looks much the same to a person.",
      sections: [
        {
          heading: "Understanding the failure",
          paragraphs: [
            "**An adversarial input** is deliberately chosen to cause a model error.",
            "**Image classifiers** can rely on visual cues that people overlook.",
            "**The output chart (4:38)** gives nearly all the classifier’s score to the wrong object despite the banana remaining visible.",
            "**A bird photograph** can retain its appearance to a person even when the classifier changes its label.",
            "**Physical scenes** can also produce unexpected classifications.",
          ],
        },
        {
          heading: "Deciding what to protect",
          paragraphs: [
            "**Exposure** depends on who can influence the inputs.",
            "**A fraud detector** faces a stronger incentive for deception than a mug inspection system.",
            "**Potential harm** helps determine how much scrutiny a system needs.",
            "**Robustness testing** checks whether predictions hold under relevant changes.",
            "**A protective check** may increase the time needed for a prediction.",
            "**Ongoing monitoring** helps defenders notice new error patterns.",
            "**Defenses** need updating as people adapt to earlier safeguards.",
          ],
        },
      ],
    },
    {
      title: "Adverse uses of AI",
      slug: "adverse-uses-of-ai",
      lectureId: "NcnS3",
      videoMinutes: 4,
      excerpt: "Consider what happens when a model works exactly as its operator intends.",
      sections: [
        {
          heading: "Uses that harm people",
          paragraphs: [
            "**Deepfakes** can falsely depict a real person saying something.",
            "**Fabricated footage** can undermine trust in genuine recordings.",
            "**Surveillance** can threaten privacy when people have little control over its use.",
            "**Fake reviews** can distort a shopper’s impression of a product.",
            "**Generated political comments** can make an opinion appear more widely held than it is.",
          ],
        },
        {
          heading: "Protecting trust",
          paragraphs: [
            "**Source checks** help readers assess where a recording came from.",
            "**Detection systems** can flag suspicious material for review.",
            "**Spam filtering** illustrates why detection must keep pace with changing forms of abuse.",
            "**Human oversight** helps account for errors in those systems.",
          ],
        },
      ],
    },
    {
      title: "AI and developing economies",
      slug: "ai-and-developing-economies",
      lectureId: "e4lNq",
      videoMinutes: 7,
      excerpt: "How could a coffee-producing region benefit from local AI expertise?",
      sections: [
        {
          heading: "Economic change",
          paragraphs: [
            "**Manufacturing jobs** have historically provided a route into higher-value work.",
            "**Automation** can narrow that route for new entrants.",
            "**The missing ladder rungs (2:38)** represent manufacturing jobs that once offered a route into higher-paid work.",
            "**The arrow from the trampoline (2:38)** lands above those rungs to illustrate leapfrogging.",
            "**Mobile networks** illustrate how a region can skip an older infrastructure investment.",
            "**Mobile payments** can reach customers before card networks are widespread.",
            "**Online education** can expand access while a country builds classrooms.",
          ],
        },
        {
          heading: "Building local capacity",
          paragraphs: [
            "**Regional expertise** can reveal useful applications in an established industry.",
            "**A strong local industry** gives teams access to problems and examples that are scarce elsewhere.",
            "**Coffee producers** can define quality problems using knowledge of local crops.",
            "**Education** develops the people needed to adapt a tool to local conditions.",
            "**Public-private partnerships** can align investment with community needs.",
            "**Public policy** shapes the protections available to affected citizens.",
          ],
        },
      ],
    },
    {
      title: "AI and jobs",
      slug: "ai-and-jobs",
      lectureId: "hy0Dz",
      videoMinutes: 8,
      excerpt: "Estimate how a job may change by examining what a worker does during the day.",
      sections: [
        {
          heading: "Tasks inside a job",
          paragraphs: [
            "**A job** contains tasks with different levels of exposure to automation.",
            "**Image interpretation** is one part of a radiologist’s work.",
            "**Clinical communication** is a separate responsibility within the same role.",
            "**Generative tools** can change which writing tasks are feasible to automate.",
            "**Office support (4:05)** has an estimated 87% of its work technically automatable in the slide’s 2033 scenario.",
            "**The adjacent 9% (4:05)** is office support’s share of global employment.",
            "**The light-blue extension (4:05)** shows the extra automation potential attributed to generative AI.",
            "**Agriculture (4:05)** has the largest workforce share in the chart at 21%.",
            "**Job forecasts** estimate possible outcomes under assumptions about adoption.",
            "**McKinsey’s 2017 scenarios** estimated that 400–800 million people could need new jobs by 2030.",
            "**The companion projection (0:55)** shows 555–890 million jobs potentially created by 2030.",
            "**New occupations** can emerge even while some existing roles disappear.",
          ],
          blocks: [{ type: "link" as const, text: "Read the original 2017 workforce projections", href: "https://www.mckinsey.com/featured-insights/future-of-work/jobs-lost-jobs-gained-what-the-future-of-work-will-mean-for-jobs-skills-and-wages" }],
        },
        {
          heading: "Helping people adapt",
          paragraphs: [
            "**Retraining** can help workers move into newly available roles.",
            "**Income support** can give displaced workers time to learn.",
            "**Conditional basic income** is Ng’s proposal for linking financial support with opportunities to retrain.",
            "**Lifelong learning** helps workers adapt as the mix of tasks changes.",
            "**Employers and governments** can make continued education accessible beyond the start of a career.",
            "**Domain knowledge** can help a specialist apply AI within an existing profession.",
          ],
        },
      ],
    },
    {
      title: "Conclusion",
      slug: "conclusion",
      lectureId: "ZbZwB",
      videoMinutes: 4,
      excerpt: "Bring the four modules together around a decision in your own workplace.",
      sections: [
        {
          heading: "Reviewing a project",
          paragraphs: [
            "**Task definition** specifies what an AI system should predict.",
            "**Data selection** identifies examples relevant to that prediction.",
            "**Technical diligence** checks whether the project can meet its target.",
            "**Business diligence** checks who would benefit from the result.",
          ],
        },
        {
          heading: "Looking beyond the model",
          paragraphs: [
            "**Team design** assigns responsibility for putting the result to use.",
            "**Impact review** considers who could be disadvantaged by the system.",
            "**Continued learning** builds on questions that emerge from the first project.",
            "**The closing slide (2:43)** points learners to the course provider’s mailing list for further study.",
            "**Coding courses** offer a route from identifying a promising use to building a first model.",
            "**Local leadership** can help colleagues weigh the effects of adopting a tool.",
          ],
        },
      ],
    },
  ],
};
