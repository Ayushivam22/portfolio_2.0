import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Cpu, GitBranch, Play, Server, Terminal } from 'lucide-react';
import { JUDGE_CASE_STUDY } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

const SAMPLE_RUNS = {
  cpp: {
    label: 'C++20',
    file: 'solution.cpp',
    code: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    cout << accumulate(a.begin(), a.end(), 0LL) << "\\n";
}`,
    steps: [
      { stage: 'QUEUED', detail: 'POST /api/submissions → 202 Accepted (sub_9481a)' },
      { stage: 'REDIS', detail: 'LPUSH judge:queue {"id":"sub_9481a","lang":"cpp20"}' },
      { stage: 'WORKER', detail: 'BRPOP consumed · Semaphore permit 2/4 acquired' },
      { stage: 'DOCKER', detail: 'g++ -O2 solution.cpp · --cpus=0.5 --memory=128m --network=none' },
      { stage: 'ACCEPTED', detail: '12/12 test cases passed · 34 ms · 11.8 MB · PostgreSQL committed' },
    ],
  },
  python: {
    label: 'Python 3.12',
    file: 'solution.py',
    code: `import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    n, nums = data[0], data[1:]
    print(sum(nums[:n]))

if __name__ == "__main__":
    solve()`,
    steps: [
      { stage: 'QUEUED', detail: 'POST /api/submissions → 202 Accepted (sub_9482f)' },
      { stage: 'REDIS', detail: 'LPUSH judge:queue {"id":"sub_9482f","lang":"py312"}' },
      { stage: 'WORKER', detail: 'BRPOP consumed · Semaphore permit 1/4 acquired' },
      { stage: 'DOCKER', detail: 'python3 solution.py · --cpus=0.5 --memory=128m --network=none' },
      { stage: 'ACCEPTED', detail: '12/12 test cases passed · 68 ms · 18.2 MB · PostgreSQL committed' },
    ],
  },
  js: {
    label: 'Node.js 20',
    file: 'solution.js',
    code: `const fs = require('fs');
const tokens = fs.readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);
const n = tokens[0];
let total = 0;
for (let i = 1; i <= n; i++) total += tokens[i];
console.log(total);`,
    steps: [
      { stage: 'QUEUED', detail: 'POST /api/submissions → 202 Accepted (sub_9483c)' },
      { stage: 'REDIS', detail: 'LPUSH judge:queue {"id":"sub_9483c","lang":"node20"}' },
      { stage: 'WORKER', detail: 'BRPOP consumed · Semaphore permit 3/4 acquired' },
      { stage: 'DOCKER', detail: 'node solution.js · --cpus=0.5 --memory=128m --network=none' },
      { stage: 'ACCEPTED', detail: '12/12 test cases passed · 51 ms · 29.4 MB · PostgreSQL committed' },
    ],
  },
};

export default function JudgeCaseStudy() {
  const sectionRef = useRef(null);
  const [selectedNodeId, setSelectedNodeId] = useState(JUDGE_CASE_STUDY.pipelineNodes[2].id);
  const [lang, setLang] = useState('cpp');
  const [simStep, setSimStep] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const timersRef = useRef([]);

  const selectedNode =
    JUDGE_CASE_STUDY.pipelineNodes.find((n) => n.id === selectedNodeId) ||
    JUDGE_CASE_STUDY.pipelineNodes[0];

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runSimulation = () => {
    clearTimers();
    setIsRunning(true);
    setSimStep(0);
    [1, 2, 3, 4].forEach((stepIdx) => {
      const id = setTimeout(() => {
        setSimStep(stepIdx);
        if (stepIdx === 4) setIsRunning(false);
      }, stepIdx * 420);
      timersRef.current.push(id);
    });
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.judge-fade', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentRun = SAMPLE_RUNS[lang];

  return (
    <section
      id="judge"
      ref={sectionRef}
      className="relative overflow-hidden bg-band text-band-ink"
    >
      {/* Subtle architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-band-glow/20 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1248px] px-4 py-24 sm:px-6 sm:py-32">
        {/* Top Asymmetric Case-Study Hero */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="t-sm font-mono uppercase tracking-[0.14em] text-band-glow">
              {JUDGE_CASE_STUDY.eyebrow}
            </p>
            <h2 className="mt-3 text-[clamp(36px,5vw,68px)] font-semibold leading-[1.02] tracking-[-0.048em]">
              {JUDGE_CASE_STUDY.title}
            </h2>
            <p className="t-lg mt-6 max-w-[34rem] text-band-ink-2">
              {JUDGE_CASE_STUDY.lead}
            </p>

            {/* Key Engineering Pillars */}
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-band-rule py-5 sm:grid-cols-4">
              {JUDGE_CASE_STUDY.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-band-ink-2">
                    {m.label}
                  </dt>
                  <dd className="mt-1 text-[15px] font-semibold text-band-ink">{m.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={JUDGE_CASE_STUDY.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                data-cursor="Open"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-band-glow px-6 py-3 text-[15px] font-semibold text-[#0e1210] transition-transform hover:scale-[1.02]"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={JUDGE_CASE_STUDY.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                data-cursor="Code"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-band-rule bg-white/[0.03] px-6 py-3 text-[15px] font-medium text-band-ink transition-colors hover:border-band-glow"
              >
                <GitBranch className="h-4 w-4 text-band-glow" />
                GitHub Repository
              </a>
            </div>
          </div>

          {/* Interactive Browser + Terminal Execution Frame */}
          <div className="judge-fade relative min-w-0 sm:pb-28 sm:pr-6">
            <figure className="m-0 min-w-0 overflow-hidden rounded-[20px] border border-white/10 bg-[#0b1511] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75)]">
              <figcaption className="flex min-h-10 flex-wrap items-center justify-between gap-2 border-b border-band-rule bg-[#12221b] px-3 py-2 sm:px-4">
                <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                  <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>

                <div className="flex flex-wrap items-center gap-1 rounded-full border border-band-rule bg-[#0b1511] p-0.5">
                  {Object.entries(SAMPLE_RUNS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        clearTimers();
                        setIsRunning(false);
                        setLang(key);
                        setSimStep(4);
                      }}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors ${
                        lang === key
                          ? 'bg-band-glow font-semibold text-[#0e1210]'
                          : 'text-band-ink-2 hover:text-band-ink'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={runSimulation}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 rounded-full bg-band-glow/15 px-3 py-1 font-mono text-[11px] font-semibold text-band-glow transition-colors hover:bg-band-glow/25 disabled:opacity-60"
                >
                  <Play className="h-3 w-3" />
                  {isRunning ? 'Running...' : 'Simulate Run'}
                </button>
              </figcaption>

              <div className="min-w-0 p-3.5 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-band-ink-2">
                  <span>{currentRun.file}</span>
                  <span>sandbox: docker-isolated · 128MB cap</span>
                </div>
                <pre className="w-full max-w-full overflow-x-auto rounded-xl border border-band-rule bg-[#070f0c] p-3 font-mono text-[11.5px] leading-[1.6] text-[#d5e4dc] sm:p-4 sm:text-[12.5px]">
                  <code>{currentRun.code}</code>
                </pre>

                <div className="mt-4 space-y-2">
                  {currentRun.steps.map((s, idx) => {
                    const active = idx <= simStep;
                    const isFinal = idx === 4 && active;
                    return (
                      <div
                        key={s.stage}
                        className={`flex min-w-0 items-start gap-2 rounded-xl border px-3 py-2 font-mono text-[11px] transition-all duration-300 sm:gap-3 sm:text-[11.5px] ${
                          isFinal
                            ? 'border-band-glow/60 bg-band-glow/15 text-band-ink'
                            : active
                              ? 'border-band-rule bg-white/[0.03] text-band-ink'
                              : 'border-transparent bg-transparent text-band-ink-2/35'
                        }`}
                      >
                        <span
                          className={`mt-0.5 shrink-0 font-semibold ${
                            isFinal ? 'text-band-glow' : active ? 'text-band-glow' : 'text-band-ink-2/40'
                          }`}
                        >
                          [{s.stage}]
                        </span>
                        <span className="min-w-0 break-words leading-snug">{s.detail}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </figure>

            {/* Floating Infrastructure Telemetry Card */}
            <div className="mt-4 rounded-2xl border border-band-rule bg-band-node/95 p-4 shadow-2xl backdrop-blur sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[270px]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-band-glow">
                  <Terminal className="h-3.5 w-3.5" />
                  judge-worker-01
                </span>
                <span className="rounded-full bg-band-glow/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-band-glow">
                  PM2 ONLINE
                </span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="rounded-lg border border-band-rule bg-black/25 p-2">
                  <span className="block text-band-ink-2">Semaphore</span>
                  <span className="mt-0.5 block font-semibold text-band-ink">
                    {isRunning ? '3 / 4 permits' : '1 / 4 permits'}
                  </span>
                </div>
                <div className="rounded-lg border border-band-rule bg-black/25 p-2">
                  <span className="block text-band-ink-2">Wait Queue</span>
                  <span className="mt-0.5 block font-semibold text-band-ink">
                    {isRunning ? '2 pending' : '0 pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive System Architecture Pipeline */}
        <div className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-sm font-mono uppercase tracking-[0.14em] text-band-glow">
                System Architecture
              </p>
              <h3 className="t-h2 mt-2">
                Client → API → Redis → Worker → Docker → Result
              </h3>
            </div>
            <p className="t-sm text-band-ink-2">
              Click any stage to inspect internal protocols &amp; concurrency controls
            </p>
          </div>

          {/* 6-Stage Animated Pipeline */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {JUDGE_CASE_STUDY.pipelineNodes.map((node, index) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`group flex w-full flex-col justify-between rounded-[20px] border p-4 text-left transition-all duration-300 ${
                      isSelected
                        ? 'border-band-glow bg-band-glow/15 shadow-[0_12px_40px_-18px_rgba(76,195,138,0.55)]'
                        : 'border-band-rule bg-white/[0.025] hover:border-band-glow/50 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-band-glow">
                        {node.step}
                      </span>
                      <span className="rounded-full border border-band-rule px-2 py-0.5 font-mono text-[10px] text-band-ink-2">
                        {node.protocol}
                      </span>
                    </div>
                    <div className="mt-4">
                      <p className="font-semibold tracking-[-0.02em] text-band-ink">
                        {node.title}
                      </p>
                      <p className="mt-1 text-[12.5px] text-band-ink-2">{node.subtitle}</p>
                    </div>
                  </button>

                  {index < JUDGE_CASE_STUDY.pipelineNodes.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="hidden h-6 w-4 shrink-0 self-center lg:block"
                    >
                      <line
                        x1="0"
                        y1="12"
                        x2="24"
                        y2="12"
                        stroke="#4cc38a"
                        strokeWidth="2"
                        className="flow-edge"
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Node Internal Inspector */}
          <div className="mt-4 rounded-[24px] border border-band-rule bg-band-node/80 p-5 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <Server className="h-4 w-4 text-band-glow" />
                  <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-band-glow">
                    Stage {selectedNode.step} · {selectedNode.protocol}
                  </span>
                </div>
                <h4 className="t-h3 mt-2 text-band-ink">
                  {selectedNode.title} — {selectedNode.subtitle}
                </h4>
                <p className="mt-3 text-band-ink-2">{selectedNode.summary}</p>
              </div>

              <ul className="space-y-2.5">
                {selectedNode.internals.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 rounded-xl border border-band-rule bg-black/20 px-4 py-3 text-[14px] text-band-ink"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-band-glow" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6 Engineering Deep-Dives */}
        <h3 className="t-h2 mt-24">How the execution engine works internally</h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {JUDGE_CASE_STUDY.deepDives.map((item) => (
            <div
              key={item.title}
              className="judge-fade rounded-[24px] border border-band-rule bg-white/[0.03] p-6 transition-colors hover:border-band-glow/40"
            >
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-band-rule bg-band-node text-band-glow">
                <Cpu className="h-4 w-4" />
              </div>
              <h4 className="t-h3">{item.title}</h4>
              <p className="mt-3 text-band-ink-2">{item.body}</p>
            </div>
          ))}
        </div>

        {/* Bottom Infrastructure Marquee & Lifecycle Strip */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="t-h2">Production Stack</h3>
            <p className="mt-3 max-w-[34rem] text-band-ink-2">
              Separate Express.js API and judge worker instances orchestrated with Redis, Docker, PostgreSQL, Nginx, and PM2 on AWS.
            </p>
            <div className="mt-6 overflow-hidden" aria-hidden="true">
              <div className="model-marquee flex w-max gap-3">
                {['a', 'b'].flatMap((copy) =>
                  JUDGE_CASE_STUDY.stackTags.map((tag) => (
                    <span
                      key={`${tag}-${copy}`}
                      className="whitespace-nowrap rounded-full border border-band-rule px-4 py-2 text-[14px] font-medium"
                    >
                      {tag}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="t-h2">Submission Lifecycle</h3>
            <ul className="mt-6 flex flex-wrap gap-2">
              {JUDGE_CASE_STUDY.lifecycleStates.map((state) => (
                <li
                  key={state}
                  className="rounded-full bg-band-glow/15 px-4 py-2 font-mono text-[13px] font-medium text-band-ink"
                >
                  {state}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
