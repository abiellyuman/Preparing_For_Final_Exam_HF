const chapters = [
  { name: "Aircraft Design", code: "08", weeks: "Weeks 08–10", icon: "sliders", description: "Design cockpits, displays and workspaces around human capabilities." },
  { name: "Human Factors in Flight", code: "09", weeks: "Weeks 11–12", icon: "plane", description: "Understand how people learn, retain and transfer skills into flight." },
  { name: "Specific Human Factor Issues", code: "10", weeks: "Weeks 13–14", icon: "tower", description: "Apply human factors to crew coordination and air traffic management." }
];

// Week, part, title, cited page, explanation, recall prompt, correct answer and distractors.
const syllabus = [
  [8, 1, "Designing for people", 5, "Controls should map naturally to their functions. The Chapanis example shows how making a control resemble the part it operates helps people distinguish it by touch and shape.", "Which redesign best helps a pilot tell the flap control from the landing gear control by touch?", "Give each control a distinct shape that resembles the part it operates.", "Use identical knobs with larger printed labels.", "Mount both knobs closer together."],
  [8, 2, "Automation and modes", 5, "Automation carries out a function previously performed by a person. Design for calibrated trust by giving the operator understandable feedback and keeping the operator in command.", "What helps a pilot supervise automation after a mode change?", "Clear feedback showing the active mode and what the system is doing.", "Hiding mode changes until a fault occurs.", "Removing manual control to prevent interruptions."],
  [8, 3, "Design for maintenance", 5, "Maintainable equipment should be easy, quick and safe to service. Design access, module layout and replacement around actual maintainers, tools and working conditions.", "Which change most directly improves maintainability?", "Use accessible, interchangeable modules.", "Require the technician to remove unrelated assemblies first.", "Choose a layout based only on appearance."],
  [9, 4, "Displays and printers", 4, "Displays must remain legible in their intended operating conditions. Prototype with representative users, tasks and environments to discover problems like poor visibility.", "How should you evaluate a prototype display intended for a cockpit with glare?", "Test it with representative users doing realistic tasks under glare.", "Assess it only in a dark room.", "Compare screen dimensions without having anyone use it."],
  [9, 5, "Controls, indicators and alarms", 4, "Make the link between a control and its indicator obvious. Protect controls against accidental actuation, and use alarms that convey the problem, its priority and guidance for responding.", "What information should a well-designed alarm make clear?", "The problem, its priority and guidance for responding.", "Only the time at which the alarm started.", "The exact hardware model producing the sound."],
  [9, 6, "Computer–human interfaces", 4, "The primary flight display (PFD) integrates airspeed, altitude and attitude. Directly usable representations and a familiar scan pattern reduce interpretation and working memory demands.", "Why group airspeed, altitude and attitude on a primary flight display?", "It reduces the need to remember information while scanning separate displays.", "It makes all three variables measure the same physical quantity.", "It removes the need to show the active flight mode."],
  [10, 7, "Workstations and system security", 5, "Design workstations around the user's tasks, viewing needs, body dimensions and capabilities. Include operational and maintenance work when deciding how people will interact with equipment.", "What should drive the placement of controls and displays at a workstation?", "The users' tasks, viewing needs and physical capabilities.", "Equal spacing between all controls.", "The dimensions of a single average user in every role."],
  [10, 8, "Personal safety and environment", 9, "Human performance takes place in a physical environment. Analyze hazards alongside conditions such as lighting, noise and vibration when evaluating equipment and tasks.", "Which evaluation best accounts for the work environment?", "Observe how noise, lighting and vibration affect the actual task.", "Evaluate each workstation only when the equipment is off.", "Assume a design is safe because workers have memorized the procedure."],
  [10, 9, "Anthropometry and documentation", 5, "Anthropometry concerns human body dimensions. Use task-relevant dimensions to design reach, clearance and adjustability for the intended user population. Documentation should support the tasks users actually carry out.", "What distinguishes a reach requirement from a clearance requirement?", "Reach must accommodate users with shorter reach, while clearance must accommodate larger users.", "Both should be calculated using only the tallest user.", "Both should use one average body dimension."],
  [11, 1, "Training, education and instruction", 5, "In the SHEL model, liveware is the human element. The model considers the person's interfaces with software, hardware, the environment and other people. Training can build knowledge and skill at those interfaces.", "In the SHEL model, which interface describes coordination between two crewmembers?", "Liveware–liveware.", "Liveware–hardware.", "Liveware–environment."],
  [11, 2, "Training transfer and feedback", 5, "Transfer is the ability to apply what was learned in a different operational context. Feedback lets learners adjust their performance, while cueing can support early practice and be reduced as learners become independent.", "Which result provides evidence of positive training transfer?", "A trainee uses the practiced skill effectively in a new operational scenario.", "A trainee remembers the date of the last class.", "A trainee completes a scenario only while following step-by-step prompts."],
  [11, 3, "Learning and memory", 4, "Learning is an internal process. Evaluate training by changes in performance or behavior. Short-term memory holds a limited amount of information briefly, so practice retrieving it after a delay.", "Which observation gives the best evidence that learning occurred?", "The trainee performs the task correctly after a delay.", "The instructor delivered every slide.", "The trainee copied every definition during class."],
  [12, 4, "Training systems", 5, "Lectures can introduce or summarize a subject. A participatory lesson allows an instructor to adapt pace and instruction. Choose a method around the performance you want learners to demonstrate.", "Which format best supports adjusting the pace based on learner responses?", "A structured lesson with active group participation.", "An unattended recording with no interaction.", "A fixed slide deck with no opportunity for questions."],
  [12, 5, "Training devices and fidelity", 5, "Fidelity is how closely a simulation reproduces relevant characteristics of the real task. Simulators enable practical training with less exposure to risk. Match fidelity to the skill being practiced.", "What should drive the choice of simulator fidelity?", "The real-world cues and behaviors needed for the training objective.", "The largest number of visual effects available.", "Maximum resemblance in details unrelated to the task."],
  [12, 6, "Instructors and classrooms", 6, "An instructor participates in a feedback loop by observing performance, providing feedback and adapting instruction. A constructive classroom encourages trainees to ask questions across authority gradients.", "Which instructor action closes the training feedback loop?", "Observe an error, give specific feedback, then let the trainee try again.", "Give all trainees the same score without observation.", "Wait until the course is over to mention a repeated error."],
  [13, 1, "Crew resource management", 6, "Crew resource management (CRM) uses available people, information, procedures and equipment to support safe decisions. Sharing and confirming information helps the team maintain a common picture.", "A crewmember sees a discrepancy the captain may have missed. Which response shows effective CRM?", "State the discrepancy clearly, ask for confirmation and agree on the next action.", "Stay quiet because the captain has more experience.", "Wait until the debrief to mention it."],
  [14, 2, "Air traffic management", 7, "Air traffic management depends on coordination across people and systems. Conflicting cues or unclear instructions can compromise shared understanding. Readback and verification help expose communication mismatches.", "What should a team do if an instruction is ambiguous during a scenario exercise?", "Clarify it and confirm the shared understanding explicitly.", "Assume the intended meaning from the previous exchange.", "Treat silence as confirmation that everyone understood."],
];

const lessons = syllabus.map(([week, part, title, page, note, question, answer, ...distractors], id) => {
  const chapter = week <= 10 ? 0 : week <= 12 ? 1 : 2;
  const partLabel = String(part).padStart(2, "0");
  const [filename, separator] = [
    ["Human Factors in Aircraft Design", "-"],
    ["Human Factor in Flight", " "],
    [part === 1 ? "Specific Human Factor Issues" : "Specific Human Factors Issues", " "]
  ][chapter];
  return {
    id, week, chapter, title, page, note, question, answer, distractors,
    pdf: encodeURI(`Lecture_Note/W${String(week).padStart(2, "0")}/C${chapters[chapter].code}${separator}P${partLabel} ${filename}.pdf`),
    figure: { 0: ["control-mapping.jpg", "Control shapes mapped to their respective functions"], 9: ["shel-model.jpg", "SHEL model and its four liveware interfaces"] }[id]
  };
});

// Each topic points to the first slide that introduces it in the lesson PDF.
const lectureTopics = [
  [
    [8, "Eight design principles", [
      "Basic design elements — Build reliable equipment and assign each task to the person or system best suited to it.",
      "Simplicity — Remove steps and features that make the task harder.",
      "Consistency — Make similar actions behave the same way.",
      "Standardization — Use shared interfaces, parts and terms where appropriate.",
      "System safety — Prevent errors and limit the harm if one occurs.",
      "User-centered perspective — Design for real users and give them timely feedback.",
      "Support and maintenance — Make help and servicing easy to reach.",
      "Training and documentation — Give users clear materials to learn and refer to."
    ]]
  ],
  [
    [5, "Operator control and feedback", [
      "Show the current mode, what the system intends to do and when it can no longer perform a task. Let the operator take over when needed."
    ]],
    [12, "Interface design", [
      "Show information the operator can act on, and give feedback after each input so the result is clear."
    ]],
    [16, "False alarms", [
      "An alarm that often sounds without a real problem can lose the operator’s trust. Evaluate false alerts alongside missed ones."
    ]]
  ],
  [
    [4, "Maintenance design", [
      "Plan access openings, covers, fasteners, connectors, cables and test points around the order in which technicians actually inspect, remove and replace parts."
    ]],
    [7, "Equipment handling", [
      "Dimensions — Leave space for hands, gloves and tools, and give equipment a secure grip.",
      "Weight — Consider lifting and carrying separately. A part that is easy to lift once may still be awkward to carry."
    ]]
  ],
  [
    [4, "Legibility and testing", [
      "Check that a display stays readable in the conditions where people will use it. Test prototypes with realistic tasks, users and lighting."
    ]],
    [8, "Location and arrangement", [
      "Keep critical displays easy to see and position related information together so people can scan it quickly."
    ]],
    [12, "Two types of glare", [
      "Diffuse glare — Ambient light washes out the display and makes details harder to distinguish.",
      "Specular glare — A distinct reflection, such as a bright window, appears on the screen."
    ]]
  ],
  [
    [3, "Controls and visual indicators", [
      "Make it clear which control changes which indicator. Shape, placement and guards can help prevent accidental activation."
    ]],
    [13, "Alarms, audio and voice communication", [
      "Alarms and alerts — Make the hazard, urgency and expected response clear. Match the alert to the operating situation.",
      "Voice communication — Make speech intelligible under expected noise and let users operate audio controls comfortably."
    ]]
  ],
  [
    [4, "Screen design", [
      "Put related information together and prioritize what the user needs first. A primary flight display groups airspeed, altitude and attitude to reduce the need to remember values across screens."
    ]],
    [11, "Keyboard and input devices", [
      "Choose an input device that suits the task, then make keys and controls easy to locate, distinguish and operate."
    ]]
  ],
  [
    [4, "Workstation and workplace", [
      "Workstation — Where a specific task happens, such as an air traffic controller’s desk.",
      "Workplace — The broader area where people work, such as the facility that contains the desk.",
      "Design for reach, viewing, lighting and access during both operation and maintenance."
    ]],
    [11, "System security", [
      "Protect access to facilities and systems. Design safeguards so authorized people can use them reliably during normal work."
    ]]
  ],
  [
    [4, "Personnel safety", [
      "Remove obstructions, protect people from hazards and provide clear alerts when a hazard needs attention."
    ]],
    [9, "Workplace environment", [
      "General criteria — Design for the range of conditions workers and equipment will face.",
      "Ventilation — Provide airflow to maintain comfort and limit contaminant buildup.",
      "Temperature and humidity — Keep conditions within a range people can tolerate while working.",
      "Illumination — Give workers enough light for the task and control glare.",
      "Noise — Protect hearing and keep important speech and alarms audible."
    ]]
  ],
  [
    [5, "Anthropometry and biomechanics", [
      "Static data — Body measurements in a fixed position help set dimensions such as seat width and clearance.",
      "Dynamic data — Reach and joint motion help determine where to put controls.",
      "Biomechanics — Consider how force, posture and repetition affect the effort a task demands."
    ]],
    [15, "User documentation", [
      "Match the language and level of detail to the user. Use consistent terms and lay out instructions in the order users need them."
    ]]
  ],
  [
    [5, "SHEL interfaces", [
      "Liveware–Software — A person works with procedures, rules or checklists.",
      "Liveware–Hardware — A person interacts with physical equipment or controls.",
      "Liveware–Environment — Conditions such as noise or lighting affect a person’s work.",
      "Liveware–Liveware — People communicate and coordinate with each other."
    ]],
    [6, "Education, training and instruction", [
      "Education builds understanding. Training develops performance in a specific task. Instruction is how the material and practice are delivered."
    ]],
    [15, "Alternatives to training", [
      "When a task is difficult, consider whether redesign or automation could help. Operators may still need to practice supervising the system and taking over."
    ]]
  ],
  [
    [8, "Types of transfer", [
      "Positive transfer — An existing skill helps you learn or perform a new task.",
      "Negative transfer — An old habit interferes with a new task. Teach where the two tasks differ so learners know when to change their response."
    ]],
    [11, "Feedback and control loops", [
      "Open loop — Output is not used to adjust the same process. Closed loop — Performance is observed and used to adjust the next attempt.",
      "Intrinsic feedback comes from doing the task. Extrinsic feedback comes from an added source, such as an instructor."
    ]],
    [14, "Guidance, cueing and prompting", [
      "Guidance helps the learner perform a movement. Cueing signals that an event is about to occur. Prompting gives the correct response after the stimulus during early practice."
    ]]
  ],
  [
    [5, "Two kinds of memory", [
      "Short-term memory — Keeps a small amount of information available briefly.",
      "Long-term memory — Stores knowledge and skills that can be recalled later."
    ]],
    [7, "Memory enhancement", [
      "Practice recalling the idea without looking. Repeat it over time and link it to something you already understand."
    ]],
    [11, "Barriers to learning", [
      "Conditions that interfere with attention or practice can affect learning. Check whether the learner can still recall and perform the task later."
    ]]
  ],
  [
    [5, "Classical approaches", [
      "Lecture and lesson — Introduce material in a lecture or invite learner participation in a structured lesson.",
      "Discussion and tutorial — Compare ideas as a group or get focused one-to-one instruction.",
      "Audiovisual methods, programmed instruction and computer-based training — Present material through media or let learners progress through structured activities with feedback."
    ]],
    [9, "Modern approaches", [
      "Simulation and scenario-based training — Practice a realistic task or make decisions in a realistic situation.",
      "Competency-based assessment and adaptive learning — Assess observable performance or adjust practice based on each learner’s progress.",
      "Blended, on-the-job and peer learning — Combine formats, practice at work or learn with others.",
      "Serious games, VR/AR and microlearning — Use game-based practice, immersive or overlaid cues, or short focused units."
    ]]
  ],
  [
    [4, "Two classes of training devices", [
      "Training aids — The instructor uses slides, diagrams or other materials to explain a subject.",
      "Training equipment — The trainee uses a device such as a simulator to practice a skill."
    ]],
    [5, "Simulation and fidelity", [
      "Fidelity is how closely a simulator reproduces the cues or behavior of real work. A simpler trainer can be enough when it reproduces the cues the lesson depends on."
    ]]
  ],
  [
    [5, "Instructor and feedback", [
      "Observe performance, give specific feedback and adapt the next exercise.",
      "Immediate feedback can correct an error in the moment. Delayed feedback can support reflection. Positive feedback reinforces what worked, while corrective feedback explains what to change."
    ]],
    [14, "Authority gradient", [
      "Give trainees enough structure to learn safely while making it easy to ask questions and raise concerns."
    ]],
    [18, "Classroom layout types", [
      "Lecture-style — Seats a large group facing the instructor. U-shape — Lets participants see each other during discussion.",
      "Cluster seating — Supports small-group collaboration. Simulator-integrated classroom — Puts practical exercises close to classroom instruction."
    ]]
  ],
  [
    [9, "Six CRM skill areas", [
      "Communication and interpersonal skills — Share clear information and confirm it was understood.",
      "Situational awareness — Track what is happening and anticipate what could change.",
      "Problem-solving, decision-making and judgment — Weigh options with the information available.",
      "Leadership — Coordinate the team and invite input.",
      "Stress management — Recognize when pressure is affecting performance.",
      "Critique — Debrief the decisions and identify improvements."
    ]],
    [14, "Five elements of CRM", [
      "Inquiry — Ask for missing information. Advocacy — State what you see or recommend.",
      "Conflict resolution — Work through disagreement. Decision-making — Choose a course of action. Critique — Review how it went."
    ]]
  ],
  [
    [9, "Airborne and ground ATM", [
      "Airborne ATM concerns the aircraft’s side of traffic management. Ground ATM includes the people and systems that coordinate traffic from the ground."
    ]],
    [16, "Three generations of air traffic control", [
      "First — Controllers relied on radio communication. Second — Radar and computer support added a view of traffic.",
      "Third — Digital systems combine surveillance with flight plans and other information to support tools such as conflict detection."
    ]],
    [25, "Human factors for controllers", [
      "Memory, communication, performance limits and fatigue all affect the controller’s work. Standard phraseology and readbacks help expose misunderstandings."
    ]]
  ]
];
