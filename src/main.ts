import Reveal from 'reveal.js';
import RevealNotes from 'reveal.js/plugin/notes/notes.esm.js';
import { extendedNotes } from './extended-notes';
import 'reveal.js/dist/reveal.css';
import './style.css';

type Slide = {
  chapter: string;
  title: string;
  lead?: string;
  body: string;
  notes: string;
  source?: string;
  className?: string;
};

const card = (number: string, title: string, text: string, extra = '') => `
  <div class="card ${extra}">
    <span class="card-number">${number}</span>
    <h3>${title}</h3>
    <p>${text}</p>
  </div>`;

const portrait = new URL('./portrait.png', import.meta.url).href;
const agenticSpark = `<svg viewBox="0 0 64 48" aria-hidden="true">
  <path d="M38 2 C39 16 45 22 63 24 C45 26 39 32 38 46 C37 32 31 26 13 24 C31 22 37 16 38 2Z"/>
  <path class="mini" d="M12 5 C12.8 11.5 16 14.7 22 15.5 C16 16.3 12.8 19.5 12 26 C11.2 19.5 8 16.3 2 15.5 C8 14.7 11.2 11.5 12 5Z"/>
</svg>`;
const agentSpark = `<svg viewBox="0 0 50 50" aria-hidden="true"><path d="M25 2 C26 17 33 24 48 25 C33 26 26 33 25 48 C24 33 17 26 2 25 C17 24 24 17 25 2Z"/></svg>`;
const agentNodes = [
  { x: 42, y: 62, size: 48 },
  { x: 134, y: 35, size: 29 },
  { x: 257, y: 30, size: 34 },
  { x: 367, y: 72, size: 42 },
  { x: 402, y: 175, size: 28 },
  { x: 372, y: 286, size: 31 },
  { x: 300, y: 388, size: 39 },
  { x: 184, y: 401, size: 27 },
  { x: 72, y: 350, size: 35 },
  { x: 25, y: 258, size: 24 },
  { x: 36, y: 146, size: 26 },
  { x: 408, y: 300, size: 24 }
];
const agentConnections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 0],
  [0, 2], [1, 11], [2, 4], [3, 11], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10], [9, 1], [10, 11],
  [0, 3], [0, 9], [1, 4], [1, 7], [2, 5], [2, 10], [3, 7], [4, 8], [5, 9], [6, 10], [7, 11], [8, 11],
  [0, 11], [2, 6], [3, 8], [5, 10]
] as const;
const agentSynapses = agentConnections.map(([from, to], index) => {
  const source = agentNodes[from];
  const target = agentNodes[to];
  const direction = index % 2 === 0 ? 1 : -1;
  const bend = direction * (24 + (index % 4) * 7);
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.max(1, Math.hypot(dx, dy));
  const midX = (source.x + target.x) / 2 - dy / length * bend;
  const midY = (source.y + target.y) / 2 + dx / length * bend;
  return { from, to, path: `M${source.x} ${source.y} Q${midX} ${midY} ${target.x} ${target.y}` };
});

const agentNetwork = `<div class="orbit">
  <svg class="synapse-network" viewBox="0 0 420 420" aria-hidden="true">
    <g class="synapse-bases">${agentSynapses.map(edge => `<path d="${edge.path}"/>`).join('')}</g>
    ${agentSynapses.map((edge, index) => `<path class="synapse-arc" data-synapse="${index}" data-from="${edge.from}" data-to="${edge.to}" d="${edge.path}"/>`).join('')}
    <g class="synapse-impulses" aria-hidden="true"></g>
  </svg>
  ${agentNodes.map((node, index) => `<span class="orbit-spark" data-agent="${index}" style="left:calc(${(node.x / 420) * 100}% - ${node.size / 2}px);top:calc(${(node.y / 420) * 100}% - ${node.size / 2}px);width:${node.size}px;height:${node.size}px" aria-hidden="true">${agentSpark}</span>`).join('')}
  <img class="orbit-portrait" src="${portrait}" alt="Pixel-art portrait of Antão Almada">
</div>`;

const graph = `
  <div class="graph" role="img" aria-label="A code graph connects an API route to a handler, validation, a service, and a database">
    <svg viewBox="0 0 760 460" aria-hidden="true">
      <path d="M155 225 L337 112 M155 225 L337 333 M337 112 L535 225 M337 333 L535 225 M535 225 L681 225" />
      <circle cx="155" cy="225" r="13"/><circle cx="337" cy="112" r="13"/>
      <circle cx="337" cy="333" r="13"/><circle cx="535" cy="225" r="13"/>
      <circle cx="681" cy="225" r="13"/>
    </svg>
    <span class="graph-node n1"><small>ENTRY</small>API route</span>
    <span class="graph-node n2"><small>CHECK</small>Validator</span>
    <span class="graph-node n3"><small>CALL</small>Handler</span>
    <span class="graph-node n4"><small>DOMAIN</small>Service</span>
    <span class="graph-node n5"><small>DATA</small>Store</span>
  </div>`;

const slides: Slide[] = [
  {
    chapter: 'Introduction',
    title: 'Hello, I’m Antão.',
    lead: 'Chief Architect at NTT DATA',
    className: 'intro',
    body: `<div class="intro-layout">
      <div><p class="intro-statement">I care about the systems <em>around</em> AI—not just the model.</p>
        <p class="muted">Architecture · developer tools · reliable AI workflows</p>
        <a class="site-link" href="https://antaoalmada.dev/">antaoalmada.dev <span>↗</span></a>
      </div>
      ${agentNetwork}
    </div>`,
    notes: `Introduce yourself as Antão Almada, Chief Architect at NTT DATA. Explain that your interest is not just what an AI model can generate in isolation, but how we design the surrounding system so that its contributions can be evaluated and trusted. Your blog documents your exploration of models, harnesses, agent infrastructure, and code knowledge graphs. Set the audience expectation: this is an architecture and engineering talk, not a model leaderboard or a product pitch. The examples and tool names are meant to be useful entry points, not endorsements that replace independent evaluation.`
  },
  {
    chapter: 'The question',
    title: 'Generative AI can help. It can also get in the way.',
    lead: 'Useful output is not the same as reliable software.',
    className: 'question-risks',
    body: `<div class="cards five">
      ${card('01', 'Non-determinism', 'The same request can yield different wording, structure, or implementation choices.', 'fragment')}
      ${card('02', 'Hallucinate', 'Invent APIs, behaviors, or evidence that do not exist.', 'fragment')}
      ${card('03', 'Lose constraints', 'Miss or forget instructions and earlier decisions.', 'fragment')}
      ${card('04', 'Duplicate code', 'Recreate logic that is already in the codebase.', 'fragment')}
      ${card('05', 'Add complexity', 'Turn a small change into a larger, fragile solution.', 'fragment')}
    </div><div class="bottom-callout">How can we <strong>reduce these behaviors</strong> without losing the benefits?</div>`,
    notes: `Generative AI can be a powerful collaborator: it can explain unfamiliar code, propose alternatives, automate repetitive work, and accelerate implementation. But a plausible result is not automatically a reliable result. The same request can produce different wording, structure, or implementation choices across attempts. The model can also invent APIs or evidence, lose an instruction during a long interaction, fail to discover an existing implementation, or over-engineer a local fix. Human developers can make similar mistakes; these are not unique to AI. The useful question for the rest of the talk is how the surrounding system can make such failures less likely and easier to detect.`
  },
  {
    chapter: 'The question',
    title: 'That is not very different from human behavior.',
    lead: 'Experience with the codebase matters as much as raw ability.',
    className: 'human-context',
    body: `<div class="compare">
      <div class="compare-panel"><span class="eyebrow">FROM THE BEGINNING</span><div class="icon-circle">01</div><h3>Knows the system</h3><p>Has seen decisions, trade-offs, and code evolve. Knows what exists and why.</p></div>
      <div class="compare-separator">vs.</div>
      <div class="compare-panel highlighted"><span class="eyebrow">JOINS YEARS LATER</span><div class="icon-circle">02</div><h3>Knows the current slice</h3><p>May miss established patterns, duplicate logic, or add unnecessary complexity.</p></div>
    </div><div class="bottom-callout">The challenge is often <strong>missing project context</strong>—not lack of intelligence.</div>`,
    notes: `A developer who has worked on a project from its beginning carries valuable historical context. They know which parts of the system perform which responsibilities and remember some of the decisions and trade-offs that shaped it. A capable developer joining after several years does not automatically have that knowledge. They may misunderstand a convention, fail to find an existing helper, recreate behavior, or add unnecessary abstraction. Generative AI often resembles that newcomer: it can reason and write code, but each task starts with only the project context the harness provides. The parallel suggests an engineering response rather than a character judgment. Give both developers and agents better ways to discover the existing system and validate their work.`
  },
  {
    chapter: '02 / The constraint',
    title: 'Models, like humans, have limited working context.',
    lead: 'Each model call starts without memory of the conversation.',
    className: 'context-limit',
    body: `<div class="context-visual"><div class="context-header"><span>ASSEMBLED FOR EACH CALL</span><span>finite token budget</span></div>
      <div class="context-stack"><div class="c1">Instructions</div><div class="c2">Conversation</div><div class="c3">Code &amp; docs</div><div class="c4">Tool results</div><div class="c5">Next<br/>response</div></div>
      <div class="context-scale"><span>Everything grows together</span><span>Limit reached → compact</span></div></div>
      <div class="bottom-callout">The harness summarizes older context to make room. It tries to keep what matters, but <strong>detail can be lost.</strong></div>`,
    notes: `A model call is effectively stateless: the model does not retain the conversation as durable memory between calls. The harness reconstructs continuity by sending the relevant state again as context. That context includes instructions, earlier conversation, retrieved code and documentation, and results from tools. It is all bounded by the model's finite context window, along with room for the next response. As the session grows, the harness can compact or summarize older material to make space. A good summary preserves the most relevant facts, but compression is lossy: wording, constraints, edge cases, and decisions can disappear.`
  },
  {
    chapter: '02 / The constraint',
    title: 'This is not a new problem.',
    lead: 'Software teams have always built safeguards around fallible contributors.',
    body: `<div class="pipeline">
      <div><span>01</span><strong>Linters</strong><small>repeatable rules and conventions</small></div><i>+</i>
      <div><span>02</span><strong>Analyzers</strong><small>known defects and risky patterns</small></div><i>+</i>
      <div><span>03</span><strong>Tests</strong><small>expected behavior and regressions</small></div><i>+</i>
      <div><span>04</span><strong>CI &amp; review</strong><small>gated, observable changes</small></div>
    </div><div class="bottom-callout">These deterministic tools already run in daily development. <strong>Agents must pass the same gates.</strong></div>`,
    notes: `Limited context, forgotten constraints, duplicated code, and unnecessary complexity did not begin with generative AI. Human developers have always faced these issues, which is one reason software teams created repeatable safeguards around daily work. Linters encode agreed conventions. Static analyzers identify known defect patterns. Tests express required behavior and catch regressions. Continuous integration and code review make the checks visible and gate consequential changes. These tools are not perfect, and deterministic does not mean infallible, but they apply the same defined check consistently. Agent-assisted work should enter the same workflow and satisfy the same definition of done.`
  },
  {
    chapter: '02 / The constraint',
    title: 'Make .NET conventions part of the workflow.',
    lead: 'Use AI to refine the rules—then make the formatter an automatic final gate.',
    className: 'dotnet-lint',
    body: `<div class="split">
      <div class="terminal"><span># Ask AI to review</span><br/><span># .editorconfig</span><br/><br/>root = true<br/><br/>[*.cs]<br/>indent_style = space<br/>indent_size = 4<br/>dotnet_diagnostic.CA2007.severity = warning</div>
      <div class="prose-block"><h3>Make the rule durable</h3><p>Have AI propose rules from the existing codebase, then review and commit the agreed configuration.</p><div class="terminal command"><span># Agent instructions</span><br/>Before finishing any .NET task:<br/><span>$ dotnet format</span><br/><span>$ dotnet format --verify-no-changes</span></div><p class="accent">Format locally; verify the same rules in CI.</p></div>
    </div>`,
    source: `<a href="https://learn.microsoft.com/dotnet/core/tools/dotnet-format">dotnet format ↗</a> &nbsp; · &nbsp; <a href="https://learn.microsoft.com/visualstudio/ide/create-portable-custom-editor-options">EditorConfig ↗</a>`,
    notes: `In a .NET repository, an .editorconfig file lets the team keep formatting, naming, language, and analyzer preferences with the code. AI can help inspect the existing C# and propose a consistent initial configuration or explain the impact of changing a rule. The team should review those proposals rather than accepting them blindly, because rule choices can create noisy warnings or large unrelated diffs. Once the configuration is agreed and committed, add an explicit repository instruction telling coding agents to run dotnet format before considering a .NET task complete. The command applies the configured whitespace, code-style, and analyzer fixes; dotnet format --verify-no-changes can then provide the same check in continuous integration. Formatting is a convention check, not a proof of correctness.`
  },
  {
    chapter: '02 / The constraint',
    title: 'Roslyn analyzers turn project rules into compiler feedback.',
    lead: 'Install existing rules—or build the checks your domain actually needs.',
    className: 'roslyn-analyzers',
    body: `<div class="split">
      <div class="terminal"><span>&lt;!-- Project configuration --&gt;</span><br/>&lt;PropertyGroup&gt;<br/>&nbsp;&nbsp;&lt;EnableNETAnalyzers&gt;true&lt;/EnableNETAnalyzers&gt;<br/>&nbsp;&nbsp;&lt;AnalysisLevel&gt;latest&lt;/AnalysisLevel&gt;<br/>&lt;/PropertyGroup&gt;<br/><br/>&lt;PackageReference Include="My.Analyzers"<br/>&nbsp;&nbsp;PrivateAssets="all" /&gt;</div>
      <div class="prose-block"><h3>Three ways to apply a rule</h3><div class="stack compact"><div><span>01</span><strong>Use SDK analyzers</strong><small>Configure .NET’s built-in rules in <code>.editorconfig</code>.</small></div><div><span>02</span><strong>Install proven packages</strong><small>Examples: Roslynator, StyleCop, or Sonar analyzers.</small></div><div><span>03</span><strong>Create a custom analyzer</strong><small>AI can draft the rule, code fix, and focused tests.</small></div></div></div>
    </div><div class="bottom-callout">Once configured, the build loads the analyzers and the compiler runs them. <strong>Humans and agents see the same diagnostics.</strong></div>`,
    source: `<a href="https://learn.microsoft.com/visualstudio/code-quality/roslyn-analyzers-overview">Roslyn analyzers overview ↗</a> &nbsp; · &nbsp; <a href="https://learn.microsoft.com/dotnet/csharp/roslyn-sdk/tutorials/how-to-write-csharp-analyzer-code-fix">Write an analyzer ↗</a>`,
    notes: `Roslyn analyzers inspect C# or Visual Basic syntax and semantics. .NET 5 and later projects receive first-party analyzers through the SDK, with project properties controlling whether and which level of analysis is enabled. External analyzers are commonly installed as NuGet packages, while each rule's severity can be configured in an .editorconfig file. During a build, MSBuild supplies the configured analyzer assemblies to the compiler, so the same project rules can report warnings or errors in the IDE, at the command line, and in continuous integration. A team can also build a domain-specific analyzer when an existing rule does not express an important API or architecture constraint. AI can accelerate the first draft, including a code fix and test fixtures, but analyzer behavior needs focused positive and negative tests.`
  },
  {
    chapter: '02 / The constraint',
    title: 'No test. No finished task.',
    lead: 'Compilation proves the code builds. Tests provide evidence that behavior changed as intended.',
    className: 'dotnet-tests',
    body: `<div class="pipeline test-gate">
      <div><span>01</span><strong>Create or update</strong><small>Cover the intended behavior and regression</small></div><i>→</i>
      <div><span>02</span><strong>Run</strong><small>Use xUnit, NUnit, or TUnit</small></div><i>→</i>
      <div><span>03</span><strong>Diagnose</strong><small>Fix the code or report the failure clearly</small></div>
    </div><div class="terminal command"><span>$ dotnet test</span><br/><small>The project selects xUnit, NUnit, or TUnit and its configured test platform.</small></div>
    <div class="bottom-callout">Repository instructions should be explicit: <strong>agents must add or update and execute relevant tests before completion.</strong></div>`,
    source: `<a href="https://learn.microsoft.com/dotnet/core/testing/">Testing in .NET ↗</a> &nbsp; · &nbsp; <a href="https://learn.microsoft.com/dotnet/core/tools/dotnet-test">dotnet test ↗</a>`,
    notes: `A successful build answers a narrow question: can the project compile. A useful test asks whether a defined behavior works and whether a regression remains absent. Repository instructions should require agents to identify the appropriate test project, create or update relevant tests, and run them before declaring a task complete. The team can use xUnit, NUnit, or TUnit; the important part is to follow the test and platform configuration already established by the repository. Many VSTest-based projects run through dotnet test, while TUnit is built on Microsoft.Testing.Platform and may use its MTP-specific invocation or run support. A failure must be investigated and either fixed or reported explicitly. Tests written by an agent still need review, because implementation and test code can share the same mistaken assumption.`
  },
  {
    chapter: '02 / The constraint',
    title: 'TDD gives AI a target—and AI lowers the cost of TDD.',
    lead: 'Define observable behavior first, then let fast tests steer every small implementation step.',
    className: 'tdd-ai',
    body: `<div class="tdd-layout">
      <div class="tdd-cycle" role="img" aria-label="Test-driven development cycles through red, green, and refactor">
        <div><span>01</span><strong>RED</strong><p>Write a failing test for the next behavior.</p></div><i>→</i>
        <div><span>02</span><strong>GREEN</strong><p>Implement the smallest change that passes it.</p></div><i>→</i>
        <div><span>03</span><strong>REFACTOR</strong><p>Improve the design without changing behavior.</p></div>
      </div>
      <div class="tdd-benefits">
        <div><span class="eyebrow">TDD IMPROVES AI RESULTS</span><p>Tests replace ambiguity with executable expectations and expose off-target code quickly.</p></div>
        <div><span class="eyebrow">AI MAKES TDD EASIER</span><p>AI can draft edge cases, implement the minimum passing change, and assist safe refactoring.</p></div>
      </div>
    </div><div class="bottom-callout">Humans own the expected behavior. AI accelerates the loop. <strong>Tests decide whether the result is acceptable.</strong></div>`,
    source: `<a href="https://martinfowler.com/bliki/TestDrivenDevelopment.html">TDD overview ↗</a> &nbsp; · &nbsp; <a href="https://learn.microsoft.com/dotnet/core/testing/unit-testing-best-practices">.NET unit-test practices ↗</a>`,
    notes: `Test-driven development turns an outcome into an executable constraint before implementation begins. The short red-green-refactor loop starts with a test for one behavior, adds only enough code to pass, and then improves the design while the test suite stays green. That sequence is especially useful with AI because it narrows the target, reduces the opportunity for invented requirements, and gives the agent immediate deterministic feedback. AI can make the practice less laborious by proposing test cases, matching repository conventions, generating fixtures, implementing a small passing change, and proposing refactors for review. Keep the human in charge of the behavior and the test's meaning: generated tests can be weak, tautological, or repeat the same mistaken assumption as the implementation.`
  },
  {
    chapter: '02 / The constraint',
    title: 'One million tokens is still not enough.',
    lead: 'Modern LLMs have much larger windows—but more context also costs more.',
    body: `<div class="window-compare"><div class="window small"><span>Typical</span><strong>200K</strong><small>token window</small></div><div class="arrow-grow">→ <small>5× larger</small></div><div class="window large"><span>Modern models</span><strong>1M</strong><small>token window</small></div><div class="window-limit"><strong>≠</strong><span>all code<br/>+ all history<br/>+ all evidence</span></div></div>
      <p class="bottom-callout">Even 1M tokens must fit the task, instructions, conversation, files, and tool results. Sending more also <strong>raises the cost.</strong></p>`,
    source: `<a href="https://platform.claude.com/docs/en/build-with-claude/context-windows">Context window examples ↗</a>`,
    notes: `Many older and still-common model configurations offered context windows around 200,000 tokens, while modern offerings now reach around one million tokens. The exact number varies by model and configuration, but the comparison conveys the scale of the improvement. A larger window is valuable and can make broader tasks practical. It still does not guarantee that a codebase fits, especially once dependencies, instructions, conversation history, retrieved documentation, logs, and room for the response are included. More context is not free: providers commonly charge according to processed tokens, so filling a larger window can make each request more expensive. Even if all source files technically fit, the agent still needs a way to select the relevant evidence.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'The same text can identify different code.',
    lead: 'Names match in a search. Language rules decide what the names actually mean.',
    body: `<div class="split">
      <div><div class="terminal"><span>$ search “Validate”</span><br/><br/><b>OrderValidator.Validate(order)</b><br/><b>PaymentValidator.Validate(payment)</b><br/><b>// “Validate” the result</b><br/><b>README.md: validate input</b></div><p class="muted">grep returns matching strings—not symbol identity.</p></div>
      <div class="question-panel"><span class="eyebrow">THE LANGUAGE RULES KNOW</span><div class="structure-list"><span>Scope</span><span>Type</span><span>Overload</span><span>Interface</span><span>Inheritance</span><span>Visibility</span></div><p class="accent">Renaming one symbol must not rename every occurrence of its name.</p></div>
    </div><div class="bottom-callout">The harness needs <strong>language-aware evidence</strong> before changing structural code.</div>`,
    notes: `The key problem is not that source code is stored as text. It is that matching text does not apply the programming language's rules. Two unrelated classes can contain methods with the same name. A name can refer to a local variable, a parameter, an overload, an interface implementation, a comment, or documentation. If the agent treats the shared spelling as shared identity, a rename can touch unrelated code or miss a relevant reference. Compilers, language servers, parsers, and semantic indexes use scope, types, overload resolution, inheritance, and other rules to determine which symbol each occurrence represents. Use this as the transition to the next slide: a structural index can preserve those distinctions and help the agent navigate and change the right code.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'An indexer turns source into a navigable code graph.',
    lead: 'codebase-memory-mcp indexes symbols and relationships, with type-aware resolution where supported.',
    className: 'indexer-summary',
    body: `<div class="split indexer-split">
      <div class="indexer-visual"><div class="indexer-steps"><span>TREE-SITTER</span><i>→</i><span>HYBRID LSP</span><i>→</i><span>LOCAL GRAPH</span></div>${graph}<small class="indexer-caption">Illustrative relationship shape; supported edges vary by language and framework.</small></div>
      <div class="indexer-capabilities"><span class="eyebrow">CODEBASE-MEMORY-MCP</span>
        <div><strong>Discover</strong><p>Find an existing symbol or implementation.</p></div>
        <div><strong>Trace</strong><p>Follow callers, callees, and dependencies.</p></div>
        <div><strong>Assess</strong><p>Identify the likely impact of a change.</p></div>
        <div><strong>Verify</strong><p>Check index coverage, then confirm source and tests.</p></div>
      </div>
    </div><div class="bottom-callout">The goal is not more context. It is <strong>better, language-aware evidence.</strong></div>`,
    source: `<a href="https://github.com/DeusData/codebase-memory-mcp">codebase-memory-mcp ↗</a> &nbsp; · &nbsp; <a href="https://antaoalmada.dev/posts/Code-Agent-Knowledge-Graphs/">Knowledge Graph Tools for AI Code Agents ↗</a>`,
    notes: `codebase-memory-mcp first uses bundled Tree-sitter grammars to extract syntax, symbols, calls, and imports. For supported language families, its Hybrid LSP layer adds type-aware resolution across imports, generics, inheritance, and related constructs. It stores the resulting local knowledge graph and exposes targeted search, source snippets, call tracing, explicit index-coverage checks, and change-impact queries. This lets the agent discover reuse opportunities, inspect callers and callees, and identify candidate affected code without repeatedly reading unrelated files. Resolution coverage varies by language and construct, and the index can be stale or incomplete, so graph findings should lead back to source and tests. Use the closing line as the segue: the benefit is better-selected context, not simply more text.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'Indexers reduce duplication risk. Metrics expose what remains.',
    lead: 'Use the project’s analyzers to catch repeated and unnecessarily complex code.',
    className: 'duplication-complexity',
    body: `<div class="duo tool-duo">
      <div class="duo-card"><span class="eyebrow">BROAD QUALITY GATE</span><h3>SonarQube</h3><p>Measures duplicated lines and blocks, cyclomatic and cognitive complexity, and configured quality-gate conditions.</p><span class="tag">Analyze &amp; gate</span></div>
      <div class="duo-card"><span class="eyebrow">CODE SIMILARITY</span><h3>Deslop</h3><p>Finds exact, renamed, and edited code copies by parsed syntax, including copies already represented differently.</p><span class="tag">Find &amp; compare</span></div>
    </div><div class="bottom-callout">Repository instructions should require agents to run the configured SonarQube and Deslop checks <strong>before declaring the task complete.</strong></div>`,
    source: `<a href="https://docs.sonarsource.com/sonarqube-server/user-guide/code-metrics/metrics-definition">SonarQube metrics ↗</a> &nbsp; · &nbsp; <a href="https://deslop.live/docs/how-it-works/">Deslop duplication model ↗</a>`,
    notes: `A code indexer can help an agent find an existing implementation before it writes another copy, but discovery is not a measurement or a quality gate. SonarQube provides project-level metrics for duplication and complexity and can evaluate configured quality-gate conditions. Deslop focuses more directly on locating and comparing duplicated or similar source ranges, including copies changed by renaming or editing. Put the relevant commands or integrations into the repository instructions and require agents to run the configured checks before completion. Findings still need review: similar code may have valid domain or performance differences, while a complexity metric is a signal rather than a complete statement about maintainability.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'Deterministic tools make AI output more trustworthy.',
    lead: 'Models can vary between attempts. Configured checks make the verification repeatable.',
    body: `<div class="cards four">
      ${card('01', 'Repeatable', 'The same rule, input, and configuration produce the same deterministic check.', 'fragment')}
      ${card('02', 'Higher quality', 'Catch regressions, risky patterns, duplication, and unnecessary complexity.', 'fragment')}
      ${card('03', 'Predictable', 'Turn team expectations into explicit pass/fail evidence and reviewable gates.', 'fragment')}
      ${card('04', 'Token-efficient', 'Run locally or in CI without consuming model input or output tokens.', 'fragment')}
    </div><div class="bottom-callout">Models <strong>propose.</strong> Deterministic tools <strong>verify.</strong></div>`,
    notes: `The tools presented so far provide a different kind of evidence from the model. With the same source, rule set, and configuration, deterministic tools such as formatters, analyzers, tests, indexers, and quality gates follow repeatable procedures. That makes their findings easier to compare over time and turns implicit team expectations into observable checks. This improves result quality by catching regressions, risky patterns, duplication, and unnecessary complexity before review. It also makes the workflow more predictable because the team can define a clear completion gate. Running those tools does not consume model input, reasoning, or output tokens, although it still requires local or CI compute time. The model remains valuable for proposing a change; deterministic tools verify what the proposal actually does.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'How do we tell agents to use the whole system?',
    lead: 'Turn the workflow into shared, executable agent infrastructure.',
    className: 'agent-guidance',
    body: `<div class="cards four">
      ${card('INSTRUCTIONS', 'AGENTS.md', 'Durable project rules, commands, boundaries, and the definition of done.', 'fragment')}
      ${card('SKILL', 'SKILL.md', 'A reusable procedure the agent loads for a matching task.', 'fragment')}
      ${card('AGENT', '.agent.md', 'A focused role with selected tools, permissions, and behavior.', 'fragment')}
      ${card('HOOK', 'Hooks', 'Lifecycle automation that checks, blocks, or adds context.', 'fragment')}
    </div><div class="bottom-callout">Instructions define policy. Skills teach procedure. Agents specialize. Hooks <strong>enforce the critical path.</strong></div>`,
    notes: `Tools do not help if the agent cannot find or apply them consistently. AGENTS.md provides durable, repository-specific instructions such as the commands to run, where important code lives, and what must pass before completion. A SKILL.md packages a reusable procedure and is selected when the task matches its description. A custom .agent.md defines a focused specialist role with the tools and boundaries it should use. Hooks intercept lifecycle events—such as before or after a tool call or at session boundaries—to inject context, validate actions, log evidence, or block an unsafe step. These mechanisms complement one another. Start with concise instructions, extract repeated procedures into skills, delegate specialized work to agents, and use hooks for checks that must happen programmatically.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'AI plugins need a portable package format.',
    lead: 'Agent Plugins v1 gives skills and MCP servers one vendor-neutral structure across compatible clients.',
    className: 'agent-plugins',
    body: `<div class="agent-plugin-layout">
      <div class="package-tree">
        <span class="eyebrow">PORTABLE PACKAGE</span>
        <div class="terminal">
          <b>my-plugin/</b><br/>
          ├── <span>plugin.json</span><br/>
          ├── <span>skills/</span><br/>
          │&nbsp;&nbsp;&nbsp;└── summarize/<br/>
          │&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── SKILL.md<br/>
          ├── <span>mcp.json</span><br/>
          └── <span>com.example.client/</span><br/>
          &nbsp;&nbsp;&nbsp;&nbsp;└── hooks/
        </div>
      </div>
      <div class="plugin-contract">
        <div><span>01</span><strong>Manifest</strong><p><code>plugin.json</code> identifies the package and its target specification version.</p></div>
        <div><span>02</span><strong>Skills</strong><p><code>skills/</code> discovers reusable Agent Skills in a fixed location.</p></div>
        <div><span>03</span><strong>MCP servers</strong><p><code>mcp.json</code> describes portable server connections and transport.</p></div>
        <div><span>04</span><strong>Client extension</strong><p>Reverse-domain namespaces hold hooks or other client-owned behavior.</p></div>
      </div>
    </div><div class="bottom-callout">The standard defines an interoperability floor. Distribution, permissions, installation, and client UX <strong>remain separate choices.</strong></div>`,
    source: `<a href="https://agent-plugins.org/">Agent Plugins ↗</a> &nbsp; · &nbsp; <a href="https://agent-plugins.org/specification">v1 specification ↗</a>`,
    notes: `The preceding slide introduced the local mechanisms that help an agent use a repository's full reliability workflow. Agent Plugins addresses the next question: how can reusable components move between compatible clients without being rearranged for every vendor? Version 1 defines a plugin as a directory with a required plugin.json manifest, Agent Skills discovered under skills, and optional MCP server configuration in mcp.json. Other behavior, including agents or hooks, is outside the portable v1 component set and can be represented through a client-owned extension namespace. The standard intentionally does not prescribe distribution, installation, permissions, or user experience. That separation creates the segue to marketplaces: a package contract creates portability, while a catalog can make packages discoverable.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'intelligentium.ai is an AI plugin marketplace.',
    lead: 'Portability makes reuse possible. A marketplace makes reusable capabilities easy to discover and evaluate.',
    className: 'intelligentium-marketplace',
    body: `<div class="split">
      <div class="marketplace-copy"><span class="marketplace-label">AI PLUGIN MARKETPLACE</span><h3><a href="https://intelligentium.ai/">intelligentium.ai <span>↗</span></a></h3><p>Discover reusable capabilities for authoring, project intelligence, .NET, VS Code, and related workflows.</p><p class="marketplace-meta">Catalogued · versioned · reviewable</p></div>
      <div class="capability-grid">
        <div><strong>agent-authoring</strong></div>
        <div><strong>codebase-memory</strong></div>
        <div><strong>apm-authoring</strong></div>
        <div><strong>agentic-discovery</strong></div>
        <div><strong>dotnet</strong></div>
        <div><strong>dotnet-rx</strong></div>
        <div><strong>vscode</strong></div>
        <div><strong>ucp</strong></div>
        <div><strong>math-foundations</strong></div>
        <div><strong>math-rotation</strong></div>
        <div><strong>math-geodesy</strong></div>
      </div>
    </div><div class="bottom-callout">A catalog is not a trust decision. Review the source, version, permissions, and client support <strong>before adoption.</strong></div>`,
    source: `<a href="https://intelligentium.ai/">intelligentium.ai ↗</a> &nbsp; · &nbsp; <a href="https://github.com/netfabric/intelligentium">Plugin catalog ↗</a>`,
    notes: `Agent Plugins and intelligentium.ai solve different parts of the reuse problem. The open specification defines a portable package format, while intelligentium.ai is an AI plugin marketplace that supplies discovery and versioned distribution. This slide does not imply that every package in every marketplace already conforms to the Agent Plugins v1 standard. The intelligentium.ai catalog shown here covers authoring, code intelligence, .NET, VS Code, and mathematical workflows. Discovery is not adoption: inspect the source, license, dependencies, version, client support, and requested tool permissions. Then pin, configure, and validate the plugin in the repository before relying on it.`
  },
  {
    chapter: '03 / Finding evidence',
    title: 'APM manages the agent supply chain.',
    lead: 'Declare skills, plugins, and MCP servers once—then restore, verify, and govern what every agent loads.',
    className: 'apm-extension',
    body: `<div class="split">
      <div class="marketplace-copy"><span class="marketplace-label">AGENT PACKAGE MANAGER</span><h3><a href="https://microsoft.github.io/apm/">APM <span>↗</span></a></h3><p>The dependency manager for skills, plugins, and MCP servers across the harnesses and marketplaces a team already uses.</p><p class="marketplace-meta">One manifest · one lockfile · one policy</p></div>
      <div class="capability-grid apm-capabilities">
        <div><span>01</span><strong>Declare once</strong><small>Keep requested dependencies in <code>apm.yml</code>.</small></div>
        <div><span>02</span><strong>Lock exactly</strong><small>Record resolved refs, commits, and deployed file hashes.</small></div>
        <div><span>03</span><strong>Restore together</strong><small>Use the lockfile and frozen installs on every clone and CI run.</small></div>
        <div><span>04</span><strong>Cross-harness</strong><small>Deploy supported content in each harness’s own format.</small></div>
        <div><span>05</span><strong>Govern sources</strong><small>Approve servers and executables through organization policy.</small></div>
        <div><span>06</span><strong>Configure MCP</strong><small>Declare a server once and translate it for each supported harness.</small></div>
      </div>
    </div><div class="bottom-callout">Prefer a visual workflow? <a href="https://antaoalmada.dev/agent-package-manager-extension/"><strong>APM for VS Code</strong> ↗</a> is a separate extension that makes APM <strong>easier to learn and use.</strong></div>`,
    source: `<a href="https://microsoft.github.io/apm/">APM docs ↗</a> &nbsp; · &nbsp; <a href="https://antaoalmada.dev/agent-package-manager-extension/">APM for VS Code ↗</a>`,
    notes: `APM is the open-source Agent Package Manager. It manages the agent supply chain with one dependency manifest, one lockfile, and optional organization policy for skills, plugins, and MCP servers. The manifest records what the project wants; the lockfile records the resolved refs, commits, and deployed file hashes; frozen installs and CI checks let a team detect drift. APM translates supported content and MCP declarations into each harness's format, while policy can control allowed sources, servers, and executables. APM for VS Code is a different, independently developed product: it is a graphical interface over APM for people who prefer a more visual workflow. It helps users browse, inspect, install, pin, and update through visible actions instead of memorizing commands; APM still performs dependency resolution and installation. The extension is not an official Microsoft product.`
  },
  {
    chapter: 'Discussion',
    title: 'Reliable AI code is an engineering system.',
    lead: 'Use the right evidence, repeatable checks, and shared agent infrastructure.',
    className: 'closing',
    body: `<div class="closing-blog"><span>FULL ARTICLES, DEEPER EXPLANATIONS &amp; LINKS</span><a href="https://antaoalmada.dev/">antaoalmada.dev <b>↗</b></a><p>Models and harnesses · code knowledge graphs · agent skills · reliable workflows</p></div><div class="closing-line"></div><p class="closing-name">Antão Almada <span>·</span> Chief Architect, NTT DATA</p><p class="closing-questions">What would make you trust the result? &nbsp; · &nbsp; Questions &amp; discussion</p><img class="closing-portrait" src="${portrait}" alt="">`,
    notes: `Wrap up by summarizing the through-line: AI-generated code becomes more useful and trustworthy when the surrounding system supplies relevant evidence and repeatable checks. Direct the audience to your blog as the main follow-up resource; it contains detailed articles on models and harnesses, code knowledge graphs, and shared AI infrastructure, along with the tool links and deeper explanations behind the presentation. Then open the room for discussion. Ask what evidence would make a generated change acceptable in their own environment, and encourage them to choose one small, measurable improvement rather than adopting every tool at once.`
  }
];

const container = document.querySelector<HTMLElement>('#slides');
if (!container) throw new Error('Presentation container is missing.');
if (extendedNotes.length !== slides.length) throw new Error('Each slide must have additional presenter notes.');

type Theme = 'dark' | 'light';
const themeToggle = document.querySelector<HTMLButtonElement>('#theme-toggle');
if (!themeToggle) throw new Error('Theme toggle is missing.');

const applyTheme = (theme: Theme) => {
  const light = theme === 'light';
  document.body.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  themeToggle.querySelector('.theme-toggle-icon')!.textContent = light ? '☾' : '☀';
  themeToggle.querySelector('.theme-toggle-label')!.textContent = light ? 'Dark theme' : 'Light theme';
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f8f6' : '#0a1119');
  localStorage.setItem('presentation-theme', theme);
};

const savedTheme = localStorage.getItem('presentation-theme');
const requestedTheme = new URLSearchParams(window.location.search).get('theme');
const initialTheme: Theme = requestedTheme === 'light' || requestedTheme === 'dark'
  ? requestedTheme
  : savedTheme === 'light' ? 'light' : 'dark';
applyTheme(initialTheme);
themeToggle.addEventListener('click', () => applyTheme(document.body.dataset.theme === 'light' ? 'dark' : 'light'));

container.innerHTML = slides.map((slide, index) => `
  <section class="slide ${slide.className ?? ''}" aria-label="${slide.chapter}: ${slide.title}">
    <div class="slide-inner">
      <header class="slide-header"><span class="brand-mark" aria-label="Agentic intelligence">${agenticSpark}</span><span>${slide.chapter}</span><span class="header-rule"></span><span class="header-number">${String(index + 1).padStart(2, '0')} / ${slides.length}</span></header>
      <div class="slide-content">
        <h1>${slide.title}</h1>
        ${slide.lead ? `<p class="lead">${slide.lead}</p>` : ''}
        <div class="slide-body">${slide.body}</div>
      </div>
      <footer class="slide-footer">
        <span>ENGINEERING RELIABILITY AROUND AI CODING AGENTS</span>
        <span class="slide-footer-meta">
          <a class="license-link" href="https://creativecommons.org/licenses/by/4.0/" aria-label="Creative Commons Attribution 4.0 license">© Antão Almada · CC BY 4.0 ↗</a>
          ${slide.source ? `<span class="footer-separator" aria-hidden="true">·</span><span>${slide.source}</span>` : ''}
        </span>
      </footer>
    </div>
    <aside class="notes"><p>${slide.notes}</p><p>${extendedNotes[index]}</p></aside>
  </section>`).join('');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
  const agents = Array.from(document.querySelectorAll<HTMLElement>('[data-agent]'));
  const arcs = Array.from(document.querySelectorAll<SVGPathElement>('[data-synapse]'));
  const impulseLayer = document.querySelector<SVGGElement>('.synapse-impulses');
  let activePulses = 0;
  const activeSynapses = new Set<number>();

  const fireSynapse = async (arc: SVGPathElement) => {
    const synapseIndex = Number(arc.dataset.synapse);
    if (!impulseLayer || activePulses >= 16 || activeSynapses.has(synapseIndex)) return;
    activeSynapses.add(synapseIndex);
    activePulses += 1;
    const impulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    impulse.setAttribute('class', 'synapse-impulse');
    impulse.setAttribute('r', '3.4');
    impulseLayer.append(impulse);

    const length = arc.getTotalLength();
    const impulseSpeed = .28;
    const duration = length / impulseSpeed;
    const startPoint = arc.getPointAtLength(0);
    impulse.setAttribute('cx', String(startPoint.x));
    impulse.setAttribute('cy', String(startPoint.y));
    try {
      await new Promise<void>(resolve => {
        const start = performance.now();
        const advance = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const point = arc.getPointAtLength(length * progress);
          impulse.setAttribute('cx', String(point.x));
          impulse.setAttribute('cy', String(point.y));
          impulse.style.opacity = String(Math.sin(progress * Math.PI) ** .45);
          impulse.setAttribute('r', String(3.1 + Math.sin(progress * Math.PI) * .9));
          if (progress < 1) {
            requestAnimationFrame(advance);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(advance);
      });
      triggerAgent(Number(arc.dataset.to));
    } finally {
      activeSynapses.delete(synapseIndex);
      activePulses -= 1;
      impulse.remove();
    }
  };

  const triggerAgent = (index: number) => {
    const agent = agents[index];
    if (!agent) return;
    agent.classList.remove('is-active');
    void agent.offsetWidth;
    agent.classList.add('is-active');
    window.setTimeout(() => agent.classList.remove('is-active'), 680);

    const outgoing = arcs.filter(arc => Number(arc.dataset.from) === index);
    const shuffled = outgoing.sort(() => Math.random() - .5);
    const count = Math.min(shuffled.length, Math.floor(Math.random() * 5));
    shuffled.slice(0, count).forEach((arc, triggerIndex) => {
      window.setTimeout(() => void fireSynapse(arc), 260 + triggerIndex * 95 + Math.random() * 120);
    });
  };

  window.setTimeout(() => {
    triggerAgent(0);
    window.setTimeout(() => triggerAgent(3), 380);
  }, 450);
  window.setInterval(() => {
    if (activePulses < 3) triggerAgent(Math.floor(Math.random() * agents.length));
  }, 2600);
}

const deck = new Reveal({
  width: 1600,
  height: 900,
  margin: 0,
  minScale: 0.2,
  maxScale: 2,
  controls: true,
  progress: true,
  hash: true,
  center: false,
  transition: reducedMotion ? 'none' : 'slide',
  transitionSpeed: 'slow',
  backgroundTransition: reducedMotion ? 'none' : 'fade',
  pdfSeparateFragments: false,
  pdfMaxPagesPerSlide: 1,
  plugins: [RevealNotes]
});

void deck.initialize();
