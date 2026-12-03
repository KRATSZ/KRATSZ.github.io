const dictionary = {
  en: {
    skipLink: "Skip to content",
    navLabel: "Sections",
    githubLink: "GitHub",
    portraitAlt: "Gaoyuan in front of snow-covered mountains",
    labArtAlt: "LabScript-AI overview, NSR Figure 1",
    openFullSizeImage: "Open full-size image",
    metaBioFabFigureAlt: "MetaBioFab workflow and modeled laboratory configuration",
    metaBioFabFigureCaption: "Figure 1 · From request to rehearsal",
    metaBioFabPhysicalAlt: "Recorded workcell, reconstructed views and Opentrons Flex assay results",
    metaBioFabPhysicalCaption: "Figure 5 · Initial physical demonstrations",
    mossLabAlt: "Opentrons Flex liquid-handling robot on a lab bench",
    navDemo: "Demo",
    navWork: "Projects",
    navFocus: "Focus",
    navPapers: "Papers",
    navNotes: "Updates",
    navContact: "Contact",
    heroEyebrow: "Gaoyuan / KRATSZ",
    heroTitle: "Execution-aware Agents for Physical Lab Automation",
    heroCopy: "I build execution-aware agents that simulate first, then run on real liquid-handling robots — detecting and recovering from failures in the loop. Biology and protein engineering are my testbed.",
    heroDemo: "Watch the robot recover",
    heroWork: "Explore projects",
    heroTrust: "Nature (co-author) · LabScript-AI 130+★ · First-author work in JCIM and Current Opinion in Biotechnology",
    factBaseLabel: "Base",
    factBase: "Shenzhen, China",
    factBridgeLabel: "Bridge",
    factBridge: "Biology × AI × automation",
    factProofLabel: "Proof",
    factProof: "Nature co-author · bioRxiv first author",
    introTitle: "About me",
    introText: "I’m a PhD student at the University of Chinese Academy of Sciences and the Shenzhen Institutes of Advanced Technology (SIAT). My research connects scientific agents, robot execution, and evaluation.",
    demoKicker: "Simulation → real machine",
    demoTitle: "One failure, recovered live.",
    demoIntro: "In this filmed Opentrons Flex comparison, the run stays paused on the left. On the right, LabScript-AI detects the tip-pickup failure, selects a recovery action, and resumes the run.",
    demoStep1Title: "Author & verify",
    demoStep1Text: "Turn natural-language intent into a protocol package and check it with the simulator and validation engine before using hardware.",
    demoStep2Title: "Simulate first",
    demoStep2Text: "Catch labware mismatches, volume overflows, and trajectory errors before execution.",
    demoStep3Title: "Run & recover",
    demoStep3Text: "Track the live run and detect failed commands. Deterministic rules govern recovery, with operator confirmation where required.",
    demoCaption: "Tip-pickup failure on the Flex. Left: paused without runtime perception. Right: LabScript-AI detects the failure and recovers.",
    demoFallback: "Watch the recovery recording on GitHub",
    demoTry: "Try the web demo",
    demoPreprint: "Read the preprint",
    workTitle: "Selected projects",
    p1Tag: "Flagship · sim-to-real",
    p1Claim: "An execution-aware agent harness that authors, simulates, and runs liquid-handling protocols — detecting and recovering from failures on a live Opentrons Flex.",
    p1Evidence: "· bioRxiv v3 (first author) · filmed recovery on a real robot",
    p2Tag: "arXiv preprint · 2026",
    p2Claim: "MetaBioFab links experimental requests to schedules and material states, so researchers can rehearse a plan and compare equipment configurations.",
    p2Outcomes: "valid plans with the original equipment",
    p2Evidence: "with an additional modeled shaker",
    p3Tag: "Virtual lab · 3D preview",
    p3Claim: "A web AI agent with local Opentrons protocol simulation and interactive Flex 3D keyframe previews for checking protocols before using hardware.",
    p3Evidence: "Local Opentrons simulation · Flex 3D keyframes · DeepSeek Harness",
    p4Tag: "Protein engineering assessment",
    p4Claim: "The official repository for the Critical Assessment of Protein Engineering, a community challenge for evaluating protein design methods.",
    p4Evidence: "· official competition repository · ACS Synthetic Biology",
    repoLink: "Repository",
    demoLink: "Web demo",
    preprintLink: "Preprint",
    focusTitle: "Research focus",
    focusOneTitle: "AI for lab automation",
    focusOneText: "Turning experimental goals into executable protocols while accounting for equipment, safety, and validation.",
    focusTwoTitle: "Scientific agent workflows",
    focusTwoText: "Building agents that can plan, call tools, check outputs, and record evidence of their work.",
    focusThreeTitle: "Sim-to-real & evaluation",
    focusThreeText: "Building benchmarks and evaluation loops where reliable comparison — in simulation and on hardware — matters as much as new model ideas.",
    papersKicker: "Publications",
    papersTitle: "Peer-reviewed work and preprints.",
    notesTitle: "Selected updates",
    noteOneTitle: "MetaBioFab preprint on arXiv",
    noteOneText: "Yuan Gao and Tong Si present a world model for planning experiments and comparing biofoundry configurations.",
    noteTwoTitle: "LabScript-AI: sim-to-real, live recovery",
    noteTwoText: "From authored protocols to a live Opentrons Flex, with filmed failure recovery.",
    noteThreeTitle: "CAPE: protein engineering assessment",
    noteThreeText: "Building evaluation infrastructure for protein design.",
    contactKicker: "Contact",
    contactTitle: "Open to research collaborations.",
    contactEmailLabel: "Email",
    contactReposLabel: "Repositories",
    contactReposText: "Browse public work",
    footerText: "AI that runs in the physical lab.",
  },
  zh: {
    skipLink: "跳到正文",
    navLabel: "页面导航",
    githubLink: "GitHub",
    portraitAlt: "高源在雪山前的照片",
    labArtAlt: "LabScript-AI 概览（NSR 图 1）",
    openFullSizeImage: "查看原图",
    metaBioFabFigureAlt: "MetaBioFab 实验规划流程和模拟实验室配置",
    metaBioFabFigureCaption: "图 1 · 从实验需求到方案预演",
    metaBioFabPhysicalAlt: "工作单元实拍、模型视图和 Opentrons Flex 实验结果",
    metaBioFabPhysicalCaption: "图 5 · 初步真机演示",
    mossLabAlt: "实验台上的 Opentrons Flex 液体处理机器人",
    navDemo: "演示",
    navWork: "项目",
    navFocus: "方向",
    navPapers: "论文",
    navNotes: "进展",
    navContact: "联系",
    heroEyebrow: "高源 / KRATSZ",
    heroTitle: "面向真实实验室自动化的执行感知智能体",
    heroCopy: "我构建执行感知的智能体：先仿真，再在真实液体处理机器人上运行，并在环内检测失败、自动恢复。生物与蛋白工程是我的试验场。",
    heroDemo: "看真机恢复",
    heroWork: "浏览项目",
    heroTrust: "Nature 合作作者 · LabScript-AI 130+★ · JCIM 与 Current Opinion in Biotechnology 一作",
    factBaseLabel: "地点",
    factBase: "中国深圳",
    factBridgeLabel: "交叉方向",
    factBridge: "生物 × AI × 自动化",
    factProofLabel: "实证",
    factProof: "Nature 合作作者 · bioRxiv 预印本一作",
    introTitle: "关于我",
    introText: "我是中国科学院大学博士生，在中国科学院深圳先进技术研究院（SIAT）开展研究，关注科研智能体、机器人执行与评估。",
    demoKicker: "仿真 → 真机",
    demoTitle: "一次失败，实时恢复。",
    demoIntro: "这是 Opentrons Flex 的真机录像。左侧任务停在故障处，右侧 LabScript-AI 检测取枪头失败、选择恢复动作并继续运行。",
    demoStep1Title: "生成并校验",
    demoStep1Text: "把自然语言意图转成协议包，上机前用仿真器和校验引擎检查。",
    demoStep2Title: "先仿真",
    demoStep2Text: "在执行前发现实验耗材不匹配、体积溢出和轨迹错误。",
    demoStep3Title: "真机执行并恢复",
    demoStep3Text: "跟踪运行并检测失败指令。恢复动作遵循确定性规则，必要时由操作员确认。",
    demoCaption: "Flex 取枪头失败。左侧未启用运行时感知，任务暂停。右侧 LabScript-AI 检测到故障并恢复。",
    demoFallback: "在 GitHub 上观看恢复录像",
    demoTry: "体验在线 Demo",
    demoPreprint: "阅读预印本",
    workTitle: "精选项目",
    p1Tag: "旗舰项目 · 仿真到真机",
    p1Claim: "执行感知的智能体框架，能够生成、仿真并运行液体处理协议，在 Opentrons Flex 真机上检测失败并恢复。",
    p1Evidence: "· bioRxiv v3（一作）· 真机故障恢复录像",
    p2Tag: "arXiv 预印本 · 2026",
    p2Claim: "MetaBioFab 将实验需求、设备排程和物料状态关联起来，用于预演实验方案和比较设备配置。",
    p2Outcomes: "个方案在原配置下通过验证",
    p2Evidence: "个方案在模拟增配一台摇床后通过验证",
    p3Tag: "虚拟实验室 · 3D 预演",
    p3Claim: "带本地 Opentrons 协议仿真和交互式 Flex 3D 关键帧预演的网页智能体，支持上机前验证协议。",
    p3Evidence: "本地 Opentrons 仿真 · Flex 3D 关键帧 · DeepSeek Harness",
    p4Tag: "蛋白工程评估",
    p4Claim: "CAPE 蛋白工程评估竞赛的官方仓库，为社区提供比较蛋白质设计方法的平台。",
    p4Evidence: "· 官方竞赛仓库 · ACS Synthetic Biology",
    repoLink: "代码仓库",
    demoLink: "在线 Demo",
    preprintLink: "预印本",
    focusTitle: "研究方向",
    focusOneTitle: "面向实验自动化的 AI",
    focusOneText: "把实验目标转成可执行协议，同时考虑设备、安全与验证要求。",
    focusTwoTitle: "科研智能体工作流",
    focusTwoText: "构建能规划、调用工具、检查输出并记录运行证据的智能体。",
    focusThreeTitle: "仿真到真机与评估",
    focusThreeText: "构建在仿真和真机上都能可靠比较的基准与评估闭环。",
    papersKicker: "论文",
    papersTitle: "同行评审与预印本成果。",
    notesTitle: "精选进展",
    noteOneTitle: "MetaBioFab 预印本发表于 arXiv",
    noteOneText: "这篇预印本介绍了如何用同一模型预演实验方案，并比较生物铸造厂的设备配置。",
    noteTwoTitle: "LabScript-AI：仿真到真机、实时恢复",
    noteTwoText: "从协议生成到 Opentrons Flex 真机，含录制的失败恢复。",
    noteThreeTitle: "CAPE：蛋白工程评估",
    noteThreeText: "为蛋白设计构建评估基础设施。",
    contactKicker: "联系",
    contactTitle: "欢迎交流与研究合作。",
    contactEmailLabel: "邮箱",
    contactReposLabel: "仓库",
    contactReposText: "查看公开项目",
    footerText: "在真实实验室里运行的 AI。",
  },
};

const languageButtons = document.querySelectorAll("[data-lang]");

function setLanguage(lang) {
  const language = lang === "zh" ? "zh" : "en";
  const copy = dictionary[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = copy[element.dataset.i18n];
    if (text) element.textContent = text;
  });
  for (const attribute of ["alt", "aria-label"]) {
    const binding = `data-i18n-${attribute}`;
    document.querySelectorAll(`[${binding}]`).forEach((element) => {
      const text = copy[element.getAttribute(binding)];
      if (text) element.setAttribute(attribute, text);
    });
  }
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    setLanguage(language);
    try {
      localStorage.setItem("preferred-language", language);
    } catch {
      // The switch still works when storage is unavailable.
    }
  });
});

try {
  setLanguage(localStorage.getItem("preferred-language"));
} catch {
  setLanguage("en");
}
