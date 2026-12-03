// All site copy lives here so the page template stays about layout.

const repo = 'https://github.com/kilnmark/kilnmark'

export const links = {
  github: repo,
  releases: `${repo}/releases/latest`,
  license: `${repo}/blob/main/LICENSE`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  trademarks: `${repo}/blob/main/TRADEMARKS.md`
}

export const nav = [
  { label: 'How it works', href: '#how' },
  { label: 'Principles', href: '#principles' },
  { label: 'Roadmap', href: '#roadmap' }
]

export const hero = {
  title: 'The proof travels with the code.',
  description:
    'Kilnmark runs your checks, signs the result, and stores it in your repository, keyed on the git tree hash. Any machine, CI system or coding agent can verify it later and skip work that has already been done.',
  note: 'Pre-alpha. Free and open source under Apache-2.0.'
}

// Real `kilnmark` output, trimmed. The tree hash matches the seal.
export const firing = {
  tree: 'aaa56a7a9aad',
  lines: [
    { tone: 'cmd', text: 'kilnmark prove' },
    { tone: 'out', text: '==> test on working tree (aaa56a7a9aad)' },
    { tone: 'ok', text: '==> test: PASS in 164ms, proof recorded' },
    { tone: 'ok', text: '==> vet: PASS in 98ms, proof recorded' },
    { tone: 'cmd', text: 'git push && kilnmark sync' },
    { tone: 'gap', text: '' },
    { tone: 'note', text: '# later, on a fresh clone somewhere else' },
    { tone: 'cmd', text: 'kilnmark verify --trust-ref origin/main' },
    { tone: 'ok', text: 'ok  test  signed by you@example.com' },
    { tone: 'ok', text: 'ok  vet   signed by you@example.com' }
  ] as const
}

export const problem = {
  title: 'Code got cheap. Verification didn\'t.',
  description:
    'Agents write code faster than CI pipelines and reviewers can check it. The process built for scarce code is now the bottleneck.',
  items: [
    {
      title: 'Waiting on CI to repeat work',
      description: 'Cloud CI re-runs tests that your machine, or your agent, already ran.'
    },
    {
      title: 'The same scrutiny for everything',
      description: 'A typo fix and an auth rewrite get the same pipeline and the same review.'
    },
    {
      title: 'Results stuck on one platform',
      description: 'A green check lives inside one forge or CI vendor. It doesn\'t survive a mirror, a migration or a fork.'
    },
    {
      title: 'Caches trusted blindly',
      description: 'Anyone who can write to a remote cache can poison it.'
    }
  ]
}

export const how = {
  title: 'How a proof is made',
  description: 'Four steps, all of them on infrastructure you already have: git, SSH keys and the machine in front of you.',
  steps: [
    {
      title: 'Prove',
      description:
        'Kilnmark exports the exact tree, runs the check on your machine or in a pinned container with no network, and records the result.',
      command: 'kilnmark prove'
    },
    {
      title: 'Sign',
      description:
        'The result becomes an in-toto statement in a DSSE envelope, signed with the SSH key you already use for git.',
      command: 'git config user.signingkey'
    },
    {
      title: 'Carry',
      description:
        'The proof is stored as a git note on the tree itself, so it follows the content through rebases, squashes and moves between forges.',
      command: 'kilnmark sync'
    },
    {
      title: 'Verify',
      description:
        'Hooks, CI, merge queues and deploy gates check the signature against your repository\'s allowed signers, and skip what is already proven.',
      command: 'kilnmark verify'
    }
  ],
  next: {
    title: 'Coming next: re-checks',
    description:
      'Clean runners will re-run a random sample of proofs. A mismatch lowers the signer\'s trust score, so cheating is expensive even when checking is cheap.'
  }
}

export const principles = {
  title: 'Built to stay out of your way',
  items: [
    {
      icon: 'i-lucide-network',
      title: 'Neutral to platforms',
      description: 'No forge, CI system or cloud is required. Platform support lives in adapters, not the core.'
    },
    {
      icon: 'i-lucide-laptop',
      title: 'Local first',
      description: 'Works offline with no account. A solo developer gets full value from hooks and local proofs.'
    },
    {
      icon: 'i-lucide-unplug',
      title: 'Always optional',
      description: 'Kilnmark never sits between you and your existing CI. Remove it and everything keeps working.'
    },
    {
      icon: 'i-lucide-file-check-2',
      title: 'Standards, not new formats',
      description: 'Built on in-toto, DSSE, SSH signing, Sigstore, OCI and git. Kilnmark adds the trust logic only.'
    },
    {
      icon: 'i-lucide-bot',
      title: 'Ready for agents',
      description: 'A CLI with JSON output, and an MCP server on the way. Works with any coding agent.'
    },
    {
      icon: 'i-lucide-scale',
      title: 'Scrutiny matched to risk',
      description: 'Docs changes get a lint. Auth, payments and migrations get the full suite and a human.'
    }
  ]
}

export const roadmap = {
  title: 'Roadmap',
  description: 'Kilnmark is built in the open, one milestone at a time.',
  milestones: [
    { title: 'Local proofs', status: 'In progress', description: 'Prove, sign, store and verify on your own machine, with a pre-push hook.' },
    { title: 'Skip work in CI', status: 'Planned', description: 'Verify-and-skip steps for GitHub Actions and GitLab CI, and a count of the CI minutes saved.' },
    { title: 'Agents and risk tiers', status: 'Planned', description: 'An MCP server, path-based risk policy, and review packets for humans.' },
    { title: 'Re-checks and trust', status: 'Planned', description: 'Random re-checks on your own runners, trust scores, and a self-hostable service.' },
    { title: 'Caching and deploy gates', status: 'Planned', description: 'A signed remote cache that speaks the Bazel Remote Execution API, and deploy gates.' },
    { title: 'Open spec and hosted service', status: 'Planned', description: 'The result format published as an open specification, plus an optional managed service.' }
  ]
}

export const install = {
  title: 'Try it on a repo',
  description: 'You need git and an SSH key. Install with Go 1.25 or later, or download a binary for Linux, macOS or Windows.',
  command: 'go install kilnmark.dev/kilnmark/cmd/kilnmark@latest',
  download: 'Download a release',
  steps: [
    { command: 'kilnmark init', description: 'Adds kilnmark.yaml and trusts your SSH signing key.' },
    { command: 'kilnmark prove', description: 'Runs your checks and records proofs for the ones that pass.' },
    { command: 'kilnmark hook install', description: 'Blocks pushes of commits that have no valid proof.' }
  ]
}
