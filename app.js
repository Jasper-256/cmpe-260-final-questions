const questions = [
  {
    topic: "Policy Gradients",
    source: "09 Policy Gradient Methods",
    question: "Why do policy-gradient methods optimize the policy directly instead of only learning a value table?",
    choices: [
      "They can represent stochastic policies and smooth action choices.",
      "They remove the need to sample trajectories from the environment.",
      "They guarantee exact Bellman backups for every visited state.",
      "They replace rewards with supervised labels at each time step."
    ],
    answer: 0,
    explanation: "Policy-gradient methods parameterize the policy and move its parameters toward higher expected return. That makes them useful for stochastic policies, continuous actions, and cases where value-only action selection is awkward."
  },
  {
    topic: "Policy Gradients",
    source: "09 Policy Gradient Methods",
    question: "In REINFORCE, what quantity multiplies the score term grad log pi(a|s)?",
    choices: [
      "The sampled return from that time step onward.",
      "The replay-buffer priority assigned to the transition.",
      "The maximum Q-value under the target network.",
      "The entropy of the next-state transition model."
    ],
    answer: 0,
    explanation: "REINFORCE uses the likelihood-ratio estimator. The score term says how to change the probability of the sampled action, and the return supplies the direction: increase actions followed by high return and decrease actions followed by low return."
  },
  {
    topic: "Variance Reduction",
    source: "09 Policy Gradient Methods",
    question: "What is the main purpose of adding a baseline to a policy-gradient estimate?",
    choices: [
      "Reduce estimator variance without changing its expected value.",
      "Turn an on-policy method into a fully offline method.",
      "Force the policy to choose deterministic actions.",
      "Make the reward function independent of the state."
    ],
    answer: 0,
    explanation: "A baseline that does not depend on the sampled action can lower variance while keeping the gradient unbiased. In actor-critic methods, the value function often plays this role."
  },
  {
    topic: "Actor-Critic",
    source: "09 Policy Gradient Methods",
    question: "What does the critic provide in an actor-critic algorithm?",
    choices: [
      "A value estimate used to guide the policy update.",
      "A hard-coded policy used to label demonstrations.",
      "A simulator that predicts every future observation.",
      "A schedule that removes exploration after one episode."
    ],
    answer: 0,
    explanation: "The actor updates the policy. The critic estimates value, Q-value, or advantage so the actor has a lower-variance learning signal than raw returns alone."
  },
  {
    topic: "Advantage",
    source: "10 Advanced Policy Gradient Methods",
    question: "What does an advantage estimate measure?",
    choices: [
      "How much better an action is than the state baseline.",
      "How random the transition model is for the next state.",
      "How far the replay buffer is from a uniform sample.",
      "How many workers are updating the global network."
    ],
    answer: 0,
    explanation: "Advantage compares an action's value to the usual value of the state. Positive advantage means the action was better than expected; negative advantage means it was worse than expected."
  },
  {
    topic: "Step Size",
    source: "10 Advanced Policy Gradient Methods",
    question: "Why can the same parameter step change one policy much more than another?",
    choices: [
      "Policy sensitivity varies across parameter space.",
      "All policies share one fixed transition matrix.",
      "Rewards always scale linearly with action labels.",
      "The environment blocks stochastic policies by design."
    ],
    answer: 0,
    explanation: "A fixed change in parameters can create a small or huge change in the action distribution, depending on where the policy currently sits. That motivates trust-region and natural-gradient ideas."
  },
  {
    topic: "Natural Gradient",
    source: "10 Advanced Policy Gradient Methods",
    question: "What is the natural policy gradient trying to account for?",
    choices: [
      "The geometry of changes in the policy distribution.",
      "The exact pixel layout of each observation frame.",
      "The number of episodes stored by the environment.",
      "The order in which actions appear in the dataset."
    ],
    answer: 0,
    explanation: "Natural gradient rescales the update using information about how parameters affect the distribution. The goal is a step that is meaningful in policy space, not just Euclidean parameter space."
  },
  {
    topic: "TRPO",
    source: "10 Advanced Policy Gradient Methods",
    question: "What is TRPO mainly designed to control during a policy update?",
    choices: [
      "The size of the distribution shift from the old policy.",
      "The number of actions available in the environment.",
      "The compression rate of observations in the replay buffer.",
      "The exact reward obtained by every sampled trajectory."
    ],
    answer: 0,
    explanation: "Trust Region Policy Optimization constrains how far the new policy can move from the old policy, commonly expressed through a KL-style trust region. This helps avoid destructive policy jumps."
  },
  {
    topic: "PPO",
    source: "10 Advanced Policy Gradient Methods",
    question: "How does PPO usually approximate a trust-region style update?",
    choices: [
      "By clipping the probability ratio in the objective.",
      "By deleting trajectories with negative rewards.",
      "By freezing the environment transition function.",
      "By replacing actions with one-hot reward vectors."
    ],
    answer: 0,
    explanation: "PPO uses a clipped surrogate objective so very large policy-ratio changes stop improving the objective. It is simpler to implement than TRPO while still discouraging large updates."
  },
  {
    topic: "ACKTR",
    source: "10 Advanced Policy Gradient Methods",
    question: "What idea is ACKTR built around?",
    choices: [
      "Kronecker-factored curvature for actor-critic updates.",
      "Hand-written action rules for continuous control.",
      "Exact dynamic programming over all future states.",
      "A replay buffer containing only successful episodes."
    ],
    answer: 0,
    explanation: "ACKTR uses Kronecker-factored approximations to capture curvature information efficiently. It is another way to make actor-critic updates more stable and scale-aware."
  },
  {
    topic: "DDPG",
    source: "11 DQN plus Actor-Critic",
    question: "Why is DDPG suited to continuous-action control problems?",
    choices: [
      "Its actor outputs a deterministic continuous action.",
      "Its critic stores one table entry per discrete action.",
      "Its policy must sample every legal action each update.",
      "Its target network removes the need for exploration."
    ],
    answer: 0,
    explanation: "DDPG combines an actor-critic setup with deterministic policy gradients. The actor can directly output continuous actions, while the critic estimates Q-values for state-action pairs."
  },
  {
    topic: "DDPG",
    source: "11 DQN plus Actor-Critic",
    question: "What does the replay buffer contribute in DDPG-style methods?",
    choices: [
      "It reuses experience and reduces sample correlation.",
      "It computes exact returns for every possible action.",
      "It guarantees that the learned Q-function is unbiased.",
      "It converts continuous actions into discrete classes."
    ],
    answer: 0,
    explanation: "Replay buffers let off-policy actor-critic methods train on past transitions. Sampling from stored experience helps break temporal correlation and improves sample efficiency."
  },
  {
    topic: "TD3",
    source: "11 DQN plus Actor-Critic",
    question: "What problem does TD3's clipped double-Q idea target?",
    choices: [
      "Overestimation from noisy learned value functions.",
      "Underflow from tiny softmax action probabilities.",
      "Missing labels in behavior-cloning datasets.",
      "Slow rendering from high-dimensional observations."
    ],
    answer: 0,
    explanation: "TD3 uses two critics and a conservative target, commonly the smaller estimate, to reduce overestimation bias. This directly addresses function-approximation error in actor-critic methods."
  },
  {
    topic: "TD3",
    source: "11 DQN plus Actor-Critic",
    question: "Why does TD3 delay some actor updates relative to critic updates?",
    choices: [
      "To let the value estimate improve before changing the policy.",
      "To keep the actor fixed for the entire training run.",
      "To make the target policy exactly match behavior cloning.",
      "To remove bootstrapping from the critic's loss."
    ],
    answer: 0,
    explanation: "The actor depends on the critic's signal. Delaying policy updates gives the critic more time to fit a useful value estimate before the actor chases it."
  },
  {
    topic: "SAC",
    source: "11 DQN plus Actor-Critic",
    question: "What extra term is central to Soft Actor-Critic's objective?",
    choices: [
      "Entropy that rewards policy randomness.",
      "A supervised label loss on expert actions.",
      "A KL limit against an exact model.",
      "A count of unique terminal states."
    ],
    answer: 0,
    explanation: "SAC maximizes expected return plus an entropy bonus. The entropy term encourages exploration and favors robust stochastic policies."
  },
  {
    topic: "SAC",
    source: "11 DQN plus Actor-Critic",
    question: "Compared with DDPG, what is a key difference in SAC's policy?",
    choices: [
      "SAC learns a stochastic policy with entropy regularization.",
      "SAC forbids neural networks in the critic function.",
      "SAC must use a tabular model of transition dynamics.",
      "SAC trains only from demonstrations without rewards."
    ],
    answer: 0,
    explanation: "DDPG uses a deterministic actor. SAC learns a stochastic actor and explicitly includes entropy, which makes exploration part of the optimization target."
  },
  {
    topic: "A2C",
    source: "12 Distributed Deep RL",
    question: "What makes A2C a synchronous distributed actor-critic method?",
    choices: [
      "A master update waits for workers' collected experience.",
      "Each worker changes the global policy at random times.",
      "The critic is removed from the update entirely.",
      "All workers train separate policies that never synchronize."
    ],
    answer: 0,
    explanation: "In A2C, workers collect experience in parallel, then the master performs an update after the batch is gathered. The synchronization point is the key difference from A3C."
  },
  {
    topic: "A3C",
    source: "12 Distributed Deep RL",
    question: "What is the main practical tradeoff in A3C's asynchronous updates?",
    choices: [
      "Higher throughput but gradients can be slightly stale.",
      "Exact Bellman backups but no parallel data collection.",
      "Lower memory use but no policy-gradient objective.",
      "Perfectly current gradients but only one worker at a time."
    ],
    answer: 0,
    explanation: "A3C workers update the global actor-critic independently. That can improve compute efficiency, but a worker's gradient may have been computed from an older version of the global parameters."
  },
  {
    topic: "Distributed RL",
    source: "12 Distributed Deep RL",
    question: "Why use multiple workers in deep reinforcement learning?",
    choices: [
      "To collect more varied experience in parallel.",
      "To avoid using any neural network function approximator.",
      "To make the environment deterministic by averaging states.",
      "To replace policy updates with a fixed action script."
    ],
    answer: 0,
    explanation: "Parallel workers can gather trajectories faster and diversify experience. Distributed actor-critic methods use that to improve learning speed and sometimes stability."
  },
  {
    topic: "Behavior Cloning",
    source: "13 Behavior Cloning and GAIL",
    question: "What is behavior cloning in imitation learning?",
    choices: [
      "Supervised learning from expert state-action pairs.",
      "Q-learning from a reward-free replay buffer.",
      "Planning with a learned transition simulator.",
      "Policy search using only random exploration."
    ],
    answer: 0,
    explanation: "Behavior cloning treats expert demonstrations as labeled examples: states are inputs and expert actions are targets. It is simple, but it inherits supervised-learning limitations."
  },
  {
    topic: "Distribution Shift",
    source: "13 Behavior Cloning and GAIL",
    question: "Why can small behavior-cloning errors become large at test time?",
    choices: [
      "The learner visits states that the expert data rarely covered.",
      "The reward function becomes unavailable after training ends.",
      "The policy gradient theorem stops applying to demonstrations.",
      "The target network updates too slowly during evaluation."
    ],
    answer: 0,
    explanation: "If the cloned policy makes a small mistake, it may enter unfamiliar states. More mistakes then compound because the training distribution did not cover those recovery states well."
  },
  {
    topic: "DAgger",
    source: "13 Behavior Cloning and GAIL",
    question: "What is the role of querying an expert in DAgger-style learning?",
    choices: [
      "Label states the learner actually reaches.",
      "Estimate the entropy temperature for SAC.",
      "Build a target network for double Q-learning.",
      "Choose the KL bound for trust-region updates."
    ],
    answer: 0,
    explanation: "DAgger addresses distribution shift by collecting expert labels on states induced by the learner's policy. That adds corrective data where the cloned policy is likely to struggle."
  },
  {
    topic: "GAIL",
    source: "13 Behavior Cloning and GAIL",
    question: "What does GAIL use a discriminator to distinguish?",
    choices: [
      "Expert behavior from learner behavior.",
      "Terminal states from starting states.",
      "Continuous actions from discrete actions.",
      "Online updates from offline batches."
    ],
    answer: 0,
    explanation: "Generative Adversarial Imitation Learning trains a policy whose occupancy behavior fools a discriminator into looking expert-like. It imitates demonstrations without directly cloning every action."
  },
  {
    topic: "Multi-Goal RL",
    source: "13 Behavior Cloning and GAIL",
    question: "What is the core trick behind hindsight experience replay?",
    choices: [
      "Relabel failed attempts using goals that were actually reached.",
      "Remove all rewards until the final policy evaluation.",
      "Train only on demonstrations with perfect expert actions.",
      "Clip policy ratios to prevent large parameter updates."
    ],
    answer: 0,
    explanation: "HER makes sparse-reward goal tasks more learnable by reinterpreting trajectories. A failed attempt for one goal may be a successful example for another achieved goal."
  },
  {
    topic: "Goal Conditioning",
    source: "13 Behavior Cloning and GAIL",
    question: "What changes when a policy is goal-conditioned?",
    choices: [
      "The goal is part of the policy input.",
      "The environment removes its transition dynamics.",
      "The critic is trained without sampled rewards.",
      "The actor is forced to be deterministic."
    ],
    answer: 0,
    explanation: "A goal-conditioned policy chooses actions based on both the state and the desired goal. That lets one policy learn behavior for many targets."
  },
  {
    topic: "Model-Based RL",
    source: "14 Model-Based RL",
    question: "What is learned in model-based reinforcement learning?",
    choices: [
      "A model of environment dynamics or outcomes.",
      "Only a table of action counts per state.",
      "A fixed list of expert labels for all states.",
      "Only the entropy temperature for a policy."
    ],
    answer: 0,
    explanation: "Model-based RL learns or uses a transition/reward model, then plans or improves the policy with that model. The model can be deterministic, stochastic, neural, or otherwise approximate."
  },
  {
    topic: "Planning",
    source: "14 Model-Based RL",
    question: "What is open-loop planning?",
    choices: [
      "Choosing an action sequence without future feedback in the plan.",
      "Updating the policy after every observed state transition.",
      "Training a value table by exact Bellman iteration.",
      "Imitating expert actions with a supervised loss."
    ],
    answer: 0,
    explanation: "Open-loop planning optimizes a sequence of future actions ahead of time. It does not condition later planned actions on observations that will arrive after execution starts."
  },
  {
    topic: "CEM",
    source: "14 Model-Based RL",
    question: "How does the cross-entropy method search for action sequences?",
    choices: [
      "Sample candidates, keep elites, and refit the sampler.",
      "Differentiate through a known symbolic transition table.",
      "Copy the action that appears most often in expert data.",
      "Clip every policy update using a probability ratio."
    ],
    answer: 0,
    explanation: "CEM is a sampling-based optimizer. It samples candidate sequences, selects high-performing elites under the model, and updates the sampling distribution toward them."
  },
  {
    topic: "Replanning",
    source: "14 Model-Based RL",
    question: "Why do model-based agents often replan after each real step?",
    choices: [
      "New observations correct errors in the planned rollout.",
      "The policy-gradient estimate requires a fresh baseline.",
      "The discriminator needs equal expert and learner batches.",
      "The target Q-network must be deleted after every action."
    ],
    answer: 0,
    explanation: "Learned models are imperfect. Replanning after observing the next real state prevents the agent from blindly following a plan based on an earlier, possibly wrong rollout."
  },
  {
    topic: "Model Error",
    source: "14 Model-Based RL",
    question: "What is a common risk when planning with a learned model?",
    choices: [
      "The planner exploits model errors that fail in reality.",
      "The replay buffer can no longer store transitions.",
      "The policy becomes unable to sample stochastic actions.",
      "The Bellman equation stops defining value functions."
    ],
    answer: 0,
    explanation: "If the learned model is wrong, optimization may discover action sequences that look good in the model but not in the real environment. This is one reason uncertainty matters."
  },
  {
    topic: "Uncertainty",
    source: "14 Model-Based RL",
    question: "How can uncertainty estimates help model-based RL?",
    choices: [
      "They warn planning away from unreliable model regions.",
      "They make expert demonstrations unnecessary for cloning.",
      "They ensure every critic update is exactly unbiased.",
      "They remove stochasticity from the true environment."
    ],
    answer: 0,
    explanation: "Uncertainty can mark where the model is less trustworthy. Planning can then avoid overconfident exploitation of poorly learned dynamics or explore where more data is valuable."
  },
  {
    topic: "Ensembles",
    source: "14 Model-Based RL",
    question: "Why are bootstrap ensembles useful for learned dynamics models?",
    choices: [
      "They estimate disagreement across plausible models.",
      "They force all models to share identical predictions.",
      "They replace planning with a behavior-cloning loss.",
      "They remove the need for any real environment data."
    ],
    answer: 0,
    explanation: "Training multiple models on resampled data gives a practical measure of epistemic uncertainty. Large disagreement signals regions where predictions may be unreliable."
  },
  {
    topic: "PETS",
    source: "14 Model-Based RL",
    question: "What does PETS combine for model-based control?",
    choices: [
      "Probabilistic ensembles with trajectory sampling.",
      "A fixed expert dataset with no reward information.",
      "A deterministic actor with delayed policy updates.",
      "A clipped surrogate objective with KL penalties."
    ],
    answer: 0,
    explanation: "PETS uses probabilistic ensemble models and samples trajectories through them during planning. This lets the controller reason about both predicted outcomes and uncertainty."
  },
  {
    topic: "Offline RL",
    source: "15 Offline Reinforcement Learning",
    question: "What defines the offline reinforcement learning setting?",
    choices: [
      "The agent learns from a fixed dataset without new interaction.",
      "The agent collects fresh rollouts after every gradient update.",
      "The environment supplies expert labels for every state.",
      "The policy must be deterministic for all continuous actions."
    ],
    answer: 0,
    explanation: "Offline RL learns from a static batch of data. The agent cannot simply explore to fix mistakes, so distribution shift and overestimation become central problems."
  },
  {
    topic: "Offline RL",
    source: "15 Offline Reinforcement Learning",
    question: "Why is distribution shift especially dangerous in offline RL?",
    choices: [
      "The learned policy may choose actions absent from the dataset.",
      "The replay buffer is refreshed after every environment step.",
      "The expert can relabel every learner state on demand.",
      "The transition model is always exact and deterministic."
    ],
    answer: 0,
    explanation: "A policy trained offline can select actions that the dataset barely covers. Value estimates for those actions may be unreliable, yet the agent has no online interaction to correct them."
  },
  {
    topic: "AWR",
    source: "15 Offline Reinforcement Learning",
    question: "What is the high-level idea of advantage-weighted regression?",
    choices: [
      "Clone dataset actions more strongly when advantage is high.",
      "Reject every transition whose reward is below zero.",
      "Plan using an ensemble of learned transition models.",
      "Synchronize gradients from workers before one update."
    ],
    answer: 0,
    explanation: "AWR keeps the supervised flavor of behavior cloning but weights actions by estimated advantage. Better-than-baseline actions receive more influence in the policy fit."
  },
  {
    topic: "IQL",
    source: "15 Offline Reinforcement Learning",
    question: "What is IQL trying to avoid during offline learning?",
    choices: [
      "Explicitly maximizing over poorly covered actions.",
      "Using value estimates for any observed transition.",
      "Learning a policy from the fixed offline dataset.",
      "Estimating expectiles from state-value targets."
    ],
    answer: 0,
    explanation: "Implicit Q-Learning is designed to be conservative about actions outside the dataset. Its value-learning setup avoids directly backing up through actions that may have unreliable estimates."
  },
  {
    topic: "Conservatism",
    source: "15 Offline Reinforcement Learning",
    question: "Why do conservative offline RL methods penalize high values for unseen actions?",
    choices: [
      "To reduce overestimation on out-of-distribution actions.",
      "To make all rewards sparse and binary before training.",
      "To force policy updates to match PPO's clipped ratio.",
      "To remove stochasticity from demonstration policies."
    ],
    answer: 0,
    explanation: "Offline value learning can overestimate actions with little data support. Conservative methods push down unsupported values so the policy is less likely to exploit estimation errors."
  },
  {
    topic: "Offline vs Imitation",
    source: "15 Offline Reinforcement Learning",
    question: "How does offline RL differ from plain imitation learning?",
    choices: [
      "Offline RL uses rewards to improve beyond copying behavior.",
      "Offline RL never trains a value function from the dataset.",
      "Offline RL requires an expert to label new learner states.",
      "Offline RL ignores action choices found in the dataset."
    ],
    answer: 0,
    explanation: "Imitation learning mostly tries to match demonstrated behavior. Offline RL also uses reward information, so it can prefer higher-return behavior within the limits of dataset support."
  },
  {
    topic: "Model-Based Offline RL",
    source: "15 Offline Reinforcement Learning",
    question: "What extra concern appears in model-based offline RL?",
    choices: [
      "Model rollouts may drift beyond the dataset's support.",
      "The policy must collect online corrections after every step.",
      "Expert action labels replace all reward information.",
      "The Bellman target cannot use any model predictions."
    ],
    answer: 0,
    explanation: "A learned model trained on fixed data may be unreliable outside that data distribution. Model-generated rollouts can compound errors if they move into unsupported regions."
  },
  {
    topic: "Final Scope",
    source: "Canvas final announcement",
    question: "According to the final-scope announcement, which module range is tested?",
    choices: [
      "Module 9 through Module 17.",
      "Module 1 through Module 8.",
      "Module 3 through Module 12.",
      "Module 14 through Module 18."
    ],
    answer: 0,
    explanation: "The Canvas announcement says the final starts from Module 9, Policy Gradient Methods, and runs through Module 17, the study guides on Model-Based RL and Offline RL."
  },
  {
    topic: "Final Scope",
    source: "Canvas final announcement",
    question: "Which topic did the announcement say to ignore?",
    choices: [
      "Imitation learning with diffusion models.",
      "Advanced policy-gradient algorithms.",
      "Model-based reinforcement learning.",
      "Offline reinforcement learning."
    ],
    answer: 0,
    explanation: "The announcement specifically says to ignore Module 14 on imitation learning with diffusion models and the corresponding papers in that module."
  }
];

const letters = ["A", "B", "C", "D"];
let order = questions.map((_, index) => index);
let current = 0;
let answers = Array(questions.length).fill(null);
let missedOnly = false;

const els = {
  progress: document.getElementById("progressText"),
  score: document.getElementById("scoreText"),
  topic: document.getElementById("topicTag"),
  source: document.getElementById("sourceTag"),
  question: document.getElementById("questionText"),
  answers: document.getElementById("answers"),
  feedback: document.getElementById("feedback"),
  prev: document.getElementById("prevBtn"),
  next: document.getElementById("nextBtn"),
  restart: document.getElementById("restartBtn"),
  missed: document.getElementById("missedBtn"),
  review: document.getElementById("reviewList")
};

function render() {
  const qIndex = order[current];
  const q = questions[qIndex];
  const choiceOrder = getChoiceOrder(qIndex);
  const selected = answers[qIndex];
  const correct = selected === q.answer;

  els.progress.textContent = `Question ${current + 1} / ${order.length}`;
  els.score.textContent = `Score ${answers.filter((value, index) => value === questions[index].answer).length}`;
  els.topic.textContent = q.topic;
  els.source.textContent = q.source;
  els.question.textContent = q.question;
  els.answers.innerHTML = "";

  choiceOrder.forEach((choiceIndex, displayIndex) => {
    const choice = q.choices[choiceIndex];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.innerHTML = `<span class="letter">${letters[displayIndex]}</span><span>${choice}</span>`;
    button.addEventListener("click", () => choose(choiceIndex));
    if (selected !== null) {
      button.disabled = true;
      if (choiceIndex === q.answer) button.classList.add("correct");
      if (choiceIndex === selected && selected !== q.answer) button.classList.add("wrong");
    }
    els.answers.appendChild(button);
  });

  if (selected === null) {
    els.feedback.hidden = true;
    els.feedback.innerHTML = "";
  } else {
    els.feedback.hidden = false;
    els.feedback.innerHTML = `<strong>${correct ? "Correct" : "Not quite"}</strong>${q.explanation}`;
  }

  els.prev.disabled = current === 0;
  els.next.textContent = current === order.length - 1 ? "Finish" : "Next";
  renderReview();
  save();
}

function getChoiceOrder(questionIndex) {
  const order = [0, 1, 2, 3];
  const shift = [1, 3, 0, 2][questionIndex % 4];
  return order.slice(shift).concat(order.slice(0, shift));
}

function choose(index) {
  const qIndex = order[current];
  if (answers[qIndex] !== null) return;
  answers[qIndex] = index;
  render();
}

function renderReview() {
  const answered = questions
    .map((q, index) => ({ q, index, chosen: answers[index] }))
    .filter(item => item.chosen !== null)
    .filter(item => !missedOnly || item.chosen !== item.q.answer);

  els.review.innerHTML = answered.length
    ? ""
    : `<div class="review-item">Answered questions will appear here.</div>`;

  answered.forEach(item => {
    const div = document.createElement("div");
    div.className = "review-item";
    const status = item.chosen === item.q.answer ? "Correct" : "Missed";
    div.innerHTML = `<strong>${status}:</strong> ${item.q.question}`;
    div.addEventListener("click", () => {
      current = order.indexOf(item.index);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    els.review.appendChild(div);
  });
}

function save() {
  localStorage.setItem("cmpe260-final-drill", JSON.stringify({ current, answers, missedOnly }));
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem("cmpe260-final-drill"));
    if (!saved) return;
    if (Array.isArray(saved.answers) && saved.answers.length === questions.length) answers = saved.answers;
    if (Number.isInteger(saved.current)) current = Math.min(Math.max(saved.current, 0), order.length - 1);
    missedOnly = Boolean(saved.missedOnly);
  } catch {
    localStorage.removeItem("cmpe260-final-drill");
  }
}

els.prev.addEventListener("click", () => {
  current = Math.max(0, current - 1);
  render();
});

els.next.addEventListener("click", () => {
  current = Math.min(order.length - 1, current + 1);
  render();
});

els.restart.addEventListener("click", () => {
  current = 0;
  answers = Array(questions.length).fill(null);
  missedOnly = false;
  render();
});

els.missed.addEventListener("click", () => {
  missedOnly = !missedOnly;
  els.missed.textContent = missedOnly ? "All Answered" : "Missed Only";
  render();
});

window.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();
  if (["1", "2", "3", "4"].includes(key)) {
    const qIndex = order[current];
    choose(getChoiceOrder(qIndex)[Number(key) - 1]);
  }
  if (key === "arrowright") els.next.click();
  if (key === "arrowleft") els.prev.click();
});

load();
els.missed.textContent = missedOnly ? "All Answered" : "Missed Only";
render();
