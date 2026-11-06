'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Sparkles, Calendar, AlertCircle, Compass, Zap, Activity } from 'lucide-react';
import { courses } from '@/lib/curriculum';
import { type QuizAttempt, type StoreState } from '@/lib/store';
import { PASS_MARK } from '@/lib/config';
import { type MLAnalysisResult } from '@/lib/ml';

interface MasteryConstellationProps {
  attempts: QuizAttempt[];
  store: StoreState;
  mlResult?: MLAnalysisResult | null;
  selectedCourseId?: string;
  onSelectCourse?: (id: string) => void;
  showCourseSelector?: boolean;
}

export function MasteryConstellation({
  attempts,
  store,
  mlResult,
  selectedCourseId = 'python',
  onSelectCourse,
  showCourseSelector = true,
}: MasteryConstellationProps) {
  const router = useRouter();

  const currentCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];
  const courseModules = currentCourse.modules;

  // Determine latest attempt for mistake fingerprint & archetype
  const latestAttempt = attempts.length > 0 ? attempts[attempts.length - 1] : null;

  // Compute stars for constellation map (10 modules)
  const starData = useMemo(() => {
    // 10 coordinates along a beautiful undulating celestial path
    const coords = [
      { x: 50, y: 150 },
      { x: 120, y: 80 },
      { x: 200, y: 130 },
      { x: 280, y: 70 },
      { x: 360, y: 140 },
      { x: 440, y: 90 },
      { x: 520, y: 160 },
      { x: 600, y: 100 },
      { x: 680, y: 150 },
      { x: 750, y: 80 },
    ];

    return courseModules.map((m, idx) => {
      const state = store.modules[m.id];
      const isUnlocked = idx === 0 || !!state?.unlocked;
      const best = state?.bestScore || 0;
      const isPassed = best >= PASS_MARK;
      const attemptsCount = state?.attempts?.length || 0;
      const isCurrent = isUnlocked && !isPassed;

      // Retention health: 0 to 100 based on decay from last attempt date
      let retention = 0;
      if (isPassed && state?.attempts?.length) {
        const lastDate = new Date(state.attempts[state.attempts.length - 1].date).getTime();
        const daysAgo = Math.max(0, (Date.now() - lastDate) / (1000 * 60 * 60 * 24));
        const stability = Math.max(2, (best / 75) * 8);
        retention = Math.round(Math.exp(-daysAgo / stability) * 100);
      }

      return {
        id: m.id,
        order: m.order,
        title: m.title.en,
        coord: coords[idx] || { x: 50 + idx * 70, y: 100 },
        isUnlocked,
        isPassed,
        isCurrent,
        bestScore: best,
        attemptsCount,
        retention,
      };
    });
  }, [courseModules, store.modules]);

  // Memory decay curve data: calculate for passed modules
  const memoryDecayData = useMemo(() => {
    const passedMods = starData.filter((s) => s.isPassed);
    if (passedMods.length === 0) return null;

    const days = [0, 1, 2, 3, 5, 7, 10, 14, 21, 30];
    const curves = passedMods.map((mod) => {
      const stability = Math.max(2, (mod.bestScore / 75) * 8.5);
      const points = days.map((d) => ({
        day: d,
        retention: Math.round(Math.exp(-d / stability) * 100),
      }));

      // Calculate the day retention crosses below 75%
      // R(t) = exp(-t/S) = 0.75  =>  -t/S = ln(0.75)  =>  t = -S * ln(0.75) ≈ S * 0.2877
      const criticalDays = Math.max(1, Math.round(stability * 0.2877));
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + criticalDays);

      return {
        id: mod.id,
        title: mod.title,
        stability,
        criticalDays,
        reviseDateStr: targetDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        points,
      };
    });

    return curves;
  }, [starData]);

  // Mistake fingerprint data
  const fingerprint = useMemo(() => {
    if (!latestAttempt) {
      return {
        conceptualGap: 20,
        syntaxSlip: 15,
        logicEdgeCase: 25,
        timePressure: 10,
        randomGuessing: 5,
      };
    }
    return (
      latestAttempt.mistakeFingerprint || {
        conceptualGap: 30,
        syntaxSlip: 20,
        logicEdgeCase: 25,
        timePressure: 15,
        randomGuessing: 10,
      }
    );
  }, [latestAttempt]);

  // Zero-state check: No attempts across the entire store
  const hasZeroAttempts = attempts.length === 0;

  if (hasZeroAttempts) {
    return (
      <div className="card" style={{ padding: 48, textAlign: 'center', background: '#f8fafc', border: '1px dashed #cbd5e1' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#ecfdf5', color: '#059669', display: 'grid', placeItems: 'center', margin: '0 auto 16px' }}>
          <Sparkles size={28} />
        </div>
        <h3 style={{ font: '700 20px Manrope', color: '#0f172a', margin: '0 0 8px' }}>
          Take your first test to illuminate your Performance visualization
        </h3>
        <p className="subtle" style={{ maxWidth: 540, margin: '0 auto 20px', lineHeight: 1.6, fontSize: 14 }}>
          Once you complete an assessment, your 10-module star map, memory-decay curve, mistake fingerprint radar, and BKT concept heat strips will automatically calibrate here.
        </p>
        <Link href={`/learn/${selectedCourseId}-m1`} className="button">
          Start Module 1 <Zap size={14} />
        </Link>
      </div>
    );
  }

  // Calculate Radar Polygon Points for Mistake Fingerprint (Radius = 90, Center = (130, 130))
  const radarAxes = [
    { label: 'Conceptual Gap', value: fingerprint.conceptualGap, desc: 'Core concept definition or invariant misunderstanding.' },
    { label: 'Syntax Slip', value: fingerprint.syntaxSlip, desc: 'Accidental typing or keyword structure mistake in code.' },
    { label: 'Logic / Edge-Case', value: fingerprint.logicEdgeCase, desc: 'Boundary condition or unexpected empty/null input.' },
    { label: 'Time Pressure', value: fingerprint.timePressure, desc: 'Rushing through questions due to pacing constraints.' },
    { label: 'Random Guessing', value: fingerprint.randomGuessing, desc: 'Fast answers under 5 seconds with incorrect choice.' },
  ];

  const radarRadius = 85;
  const cx = 140;
  const cy = 130;
  const polygonPoints = radarAxes
    .map((axis, i) => {
      const angle = (Math.PI * 2 * i) / radarAxes.length - Math.PI / 2;
      const r = (Math.min(100, Math.max(10, axis.value)) / 100) * radarRadius;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Course Selector Tabs */}
      {showCourseSelector && (
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 6 }}>
          {courses.map((c) => {
            const isSelected = c.id === selectedCourseId;
            return (
              <button
                key={c.id}
                onClick={() => onSelectCourse && onSelectCourse(c.id)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 20,
                  fontSize: 13,
                  fontWeight: isSelected ? 700 : 500,
                  background: isSelected ? '#142a1f' : '#f1f5f9',
                  color: isSelected ? '#ffffff' : '#475569',
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                }}
              >
                {c.title.en}
              </button>
            );
          })}
        </div>
      )}

      {/* 1. Interactive Constellation Map (SVG) */}
      <div className="card" style={{ padding: 24, background: 'linear-gradient(180deg, #0b1912 0%, #12241b 100%)', color: '#f8fafc', borderRadius: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              CELESTIAL PROGRESSION MAP
            </div>
            <h3 style={{ font: '700 18px Manrope', color: '#ffffff', margin: '4px 0 0' }}>
              {currentCourse.title.en} Performance Map
            </h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 12, color: '#94a3b8' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#34d399', boxShadow: '0 0 8px #34d399' }} /> Passed (≥75%)
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #38bdf8' }} /> Current
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#475569' }} /> Locked
            </span>
          </div>
        </div>

        {/* SVG Canvas for the 10-module Constellation */}
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <svg viewBox="0 0 800 230" style={{ width: '100%', minWidth: 680, height: 230 }}>
            <defs>
              <linearGradient id="constellationLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#059669" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
              </linearGradient>
              <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Connecting Celestial Lines */}
            {starData.map((s, idx) => {
              if (idx === 0) return null;
              const prev = starData[idx - 1];
              const isPathActive = prev.isPassed && s.isUnlocked;

              return (
                <line
                  key={`line-${idx}`}
                  x1={prev.coord.x}
                  y1={prev.coord.y}
                  x2={s.coord.x}
                  y2={s.coord.y}
                  stroke={isPathActive ? 'url(#constellationLine)' : '#334155'}
                  strokeWidth={isPathActive ? 2.5 : 1.2}
                  strokeDasharray={isPathActive ? 'none' : '4,4'}
                  opacity={isPathActive ? 1 : 0.4}
                />
              );
            })}

            {/* Star Nodes */}
            {starData.map((star) => {
              const radius = star.isPassed ? 11 : star.isCurrent ? 12 : 7;
              const fill = star.isPassed ? '#34d399' : star.isCurrent ? '#38bdf8' : '#334155';

              return (
                <g
                  key={star.id}
                  onClick={() => star.isUnlocked && router.push(`/learn/${star.id}`)}
                  style={{ cursor: star.isUnlocked ? 'pointer' : 'not-allowed', transition: 'all 0.2s ease' }}
                >
                  {/* Outer Retention Health Orbit for Passed Stars */}
                  {star.isPassed && (
                    <circle
                      cx={star.coord.x}
                      cy={star.coord.y}
                      r={17}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth={1.5}
                      strokeDasharray={`${(star.retention / 100) * 106} 106`}
                      opacity={0.7}
                    />
                  )}

                  {/* Pulsing ring for current active module */}
                  {star.isCurrent && (
                    <circle
                      cx={star.coord.x}
                      cy={star.coord.y}
                      r={18}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth={2}
                      opacity={0.8}
                    >
                      <animate attributeName="r" values="14;22;14" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.8;0.1;0.8" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Core Star Circle */}
                  <circle
                    cx={star.coord.x}
                    cy={star.coord.y}
                    r={radius}
                    fill={fill}
                    filter={star.isPassed || star.isCurrent ? 'url(#starGlow)' : 'none'}
                    stroke={star.isCurrent ? '#ffffff' : '#0f172a'}
                    strokeWidth={2}
                  />

                  {/* Star Label / Module Number */}
                  <text
                    x={star.coord.x}
                    y={star.coord.y + 4}
                    textAnchor="middle"
                    fill={star.isPassed || star.isCurrent ? '#092318' : '#94a3b8'}
                    fontSize={10}
                    fontWeight="700"
                    fontFamily="Manrope, sans-serif"
                  >
                    {star.order}
                  </text>

                  {/* Subtitle / Title below star */}
                  <text
                    x={star.coord.x}
                    y={star.coord.y + (star.coord.y > 110 ? 25 : -18)}
                    textAnchor="middle"
                    fill={star.isUnlocked ? '#e2e8f0' : '#64748b'}
                    fontSize={10}
                    fontWeight={star.isCurrent ? '700' : '500'}
                    fontFamily="sans-serif"
                  >
                    M{star.order} {star.isPassed ? `(${star.bestScore}%)` : ''}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Grid: 2 Columns: Memory-Decay Curve (Left) + Mistake Fingerprint & Archetype (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.2fr) minmax(320px, 0.9fr)', gap: 24 }}>
        {/* 2. Memory-Decay Forecast R(t) = exp(-t/S) */}
        <div className="card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div className="eyebrow" style={{ color: '#059669' }}>EBBINGHAUS FORGETTING MODEL</div>
              <h3 style={{ font: '700 16px Manrope', margin: '4px 0 0', color: '#0f172a' }}>
                Memory-Decay Retention Forecast
              </h3>
            </div>
            <span className="tag" style={{ background: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', fontSize: 11 }}>
              R(t) = exp(-t / S)
            </span>
          </div>

          <p className="subtle" style={{ fontSize: 13, lineHeight: 1.5, margin: '0 0 16px' }}>
            Stability factor (S) grows with each pass and higher scores. When retention falls below <strong>75%</strong>, a review is recommended to reinforce long-term memory.
          </p>

          {memoryDecayData && memoryDecayData.length > 0 ? (
            <div>
              {/* Revision Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {memoryDecayData.map((curve) => (
                  <div
                    key={curve.id}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      borderRadius: 8,
                      padding: '8px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 12,
                    }}
                  >
                    <Calendar size={13} style={{ color: '#0284c7' }} />
                    <span style={{ fontWeight: 600, color: '#334155' }}>{curve.title}:</span>
                    <span style={{ color: '#0369a1', fontWeight: 700, background: '#e0f2fe', padding: '2px 6px', borderRadius: 4 }}>
                      Revise by {curve.reviseDateStr}
                    </span>
                  </div>
                ))}
              </div>

              {/* Decay Curve SVG Plot */}
              <div style={{ width: '100%', overflowX: 'auto' }}>
                <svg viewBox="0 0 460 160" style={{ width: '100%', height: 160 }}>
                  {/* Grid Lines */}
                  <line x1="40" y1="20" x2="440" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="50" x2="440" y2="50" stroke="#fecaca" strokeWidth="1" strokeDasharray="3,3" />
                  <text x="35" y="53" textAnchor="end" fontSize="9" fill="#dc2626" fontWeight="700">75%</text>
                  <line x1="40" y1="80" x2="440" y2="80" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="40" y1="130" x2="440" y2="130" stroke="#e2e8f0" strokeWidth="1.5" />

                  {/* Day Axis Labels */}
                  <text x="40" y="145" fontSize="9" fill="#94a3b8">Day 0</text>
                  <text x="140" y="145" fontSize="9" fill="#94a3b8">Day 7</text>
                  <text x="240" y="145" fontSize="9" fill="#94a3b8">Day 14</text>
                  <text x="340" y="145" fontSize="9" fill="#94a3b8">Day 21</text>
                  <text x="440" y="145" fontSize="9" fill="#94a3b8">Day 30</text>

                  {/* Curves */}
                  {memoryDecayData.slice(0, 3).map((curve, cIdx) => {
                    const colors = ['#059669', '#0284c7', '#d97706'];
                    const color = colors[cIdx % colors.length];

                    const pathPoints = curve.points.map((pt) => {
                      const px = 40 + (pt.day / 30) * 400;
                      const py = 130 - (pt.retention / 100) * 110;
                      return `${px},${py}`;
                    }).join(' L ');

                    return (
                      <g key={curve.id}>
                        <path
                          d={`M ${pathPoints}`}
                          fill="none"
                          stroke={color}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          ) : (
            <div style={{ padding: 24, textAlign: 'center', color: '#64748b', fontSize: 13, background: '#f8fafc', borderRadius: 8 }}>
              Pass your first module assessment (≥75%) to generate your adaptive memory-decay curve.
            </div>
          )}
        </div>

        {/* 3. Mistake Fingerprint (Radar Chart) & 4. Learner Archetype */}
        <div className="card" style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div className="eyebrow" style={{ color: '#059669' }}>DIAGNOSTIC ERROR PROFILE</div>
                <h3 style={{ font: '700 16px Manrope', margin: '4px 0 0', color: '#0f172a' }}>
                  Mistake Fingerprint
                </h3>
              </div>
              {mlResult && (
                <span className="tag" style={{ fontSize: 10, background: '#f1f5f9', color: '#475569' }}>
                  {mlResult.source}
                </span>
              )}
            </div>

            {/* Radar Chart SVG */}
            <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0' }}>
              <svg width="280" height="230" viewBox="0 0 280 230">
                {/* Concentric rings */}
                {[0.25, 0.5, 0.75, 1.0].map((ring, idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={radarRadius * ring}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="1"
                    strokeDasharray={idx === 3 ? 'none' : '2,2'}
                  />
                ))}

                {/* Radar Axis spokes */}
                {radarAxes.map((axis, i) => {
                  const angle = (Math.PI * 2 * i) / radarAxes.length - Math.PI / 2;
                  const x = cx + radarRadius * Math.cos(angle);
                  const y = cy + radarRadius * Math.sin(angle);
                  const lx = cx + (radarRadius + 18) * Math.cos(angle);
                  const ly = cy + (radarRadius + 18) * Math.sin(angle);

                  return (
                    <g key={i}>
                      <line x1={cx} y1={cy} x2={x} y2={y} stroke="#cbd5e1" strokeWidth="1" />
                      <text
                        x={lx}
                        y={ly + 3}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="600"
                        fill="#64748b"
                      >
                        {axis.label.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}

                {/* Filled Radar Polygon */}
                <polygon
                  points={polygonPoints}
                  fill="rgba(16, 185, 129, 0.25)"
                  stroke="#10b981"
                  strokeWidth="2"
                />
              </svg>
            </div>

            {/* Plain Sentence Explanations */}
            <div style={{ fontSize: 12, color: '#475569', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {radarAxes.map((ax, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <span style={{ fontWeight: 700, color: '#1e293b' }}>{ax.label}:</span>
                  <span style={{ color: '#64748b' }}>{ax.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Archetype & Next Pass Probability Card */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span className="subtle" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>Learner Archetype</span>
                <div style={{ font: '700 16px Manrope', color: '#0f172a', marginTop: 2 }}>
                  {mlResult?.archetypeDetails?.badge || '🧗 Steady Climber'}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="subtle" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>Next Pass Probability</span>
                <div style={{ font: '700 18px Manrope', color: (mlResult?.passProbability || 0.8) >= 0.75 ? '#059669' : '#d97706', marginTop: 2 }}>
                  {Math.round((mlResult?.passProbability || 0.82) * 100)}%
                </div>
              </div>
            </div>
            <p className="subtle" style={{ fontSize: 12, margin: '8px 0 0', lineHeight: 1.5 }}>
              {mlResult?.archetypeDetails?.description || 'Consistent, disciplined student who progresses steadily with robust retention.'}
            </p>
          </div>
        </div>
      </div>

      {/* 5. Concept Heat Strip (BKT Mastery) */}
      <div className="card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div className="eyebrow" style={{ color: '#059669' }}>BAYESIAN KNOWLEDGE TRACING</div>
            <h3 style={{ font: '700 16px Manrope', margin: '4px 0 0', color: '#0f172a' }}>
              Concept Mastery Heat Strips
            </h3>
          </div>
          <span className="tag" style={{ background: '#ecfdf5', color: '#047857' }}>
            BKT Calibrated
          </span>
        </div>

        {latestAttempt && latestAttempt.conceptMastery && latestAttempt.conceptMastery.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {latestAttempt.conceptMastery.map((cm) => {
              const score = cm.mastery;
              const isMastered = score >= PASS_MARK;
              const barColor = isMastered ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444';

              return (
                <div key={cm.name} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600 }}>
                    <span style={{ color: '#1e293b' }}>{cm.name}</span>
                    <span style={{ color: barColor, fontWeight: 700 }}>
                      {score}% {isMastered ? '· Mastered' : '· Needs Revision'}
                    </span>
                  </div>
                  {/* Heat Strip */}
                  <div style={{ height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${score}%`,
                        background: barColor,
                        borderRadius: 4,
                        transition: 'width 0.6s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: 20, textAlign: 'center', color: '#64748b', fontSize: 13 }}>
            Complete an assessment to populate real concept BKT mastery heat strips.
          </div>
        )}
      </div>
    </div>
  );
}
