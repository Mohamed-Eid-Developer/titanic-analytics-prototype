'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  ErrorBar,
  Legend,
  Line,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Passenger } from '@/lib/titanic-data'
import { ageHistogram, summarizeBy, townName } from '@/lib/titanic-data'

const ACCENT = 'var(--accent)'
const MUTED = 'var(--muted-foreground)'
const GRID = 'var(--chart-grid)'
const TOOLTIP_STYLE = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, color: 'var(--foreground)' }
const axis = { tick: { fill: 'var(--muted-foreground)', fontSize: 11 }, axisLine: false, tickLine: false }

export function SurvivalDonut({ rows }: { rows: Passenger[] }) {
  const values = [
    { name: 'Survived', value: rows.filter((row) => row.survived === 1).length },
    { name: 'Did not survive', value: rows.filter((row) => row.survived === 0).length },
  ]
  return <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={values} dataKey="value" nameKey="name" innerRadius="66%" outerRadius="88%" paddingAngle={4} stroke="none">{values.map((entry, index) => <Cell key={entry.name} fill={index === 0 ? ACCENT : MUTED} />)}</Pie><Tooltip contentStyle={TOOLTIP_STYLE} /><Legend verticalAlign="bottom" iconType="circle" wrapperStyle={{ fontSize: 12, color: 'var(--muted-foreground)' }} /></PieChart></ResponsiveContainer>
}

export function GenderSurvivalChart({ rows }: { rows: Passenger[] }) {
  const data = summarizeBy(rows, (row) => row.sex === 'female' ? 'Women' : 'Men')
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value, name) => [value, name === 'survived' ? 'Survived' : 'Did not survive']} /><Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: 11 }} /><Bar dataKey="survived" name="Survived" stackId="a" fill={ACCENT} radius={[3, 3, 0, 0]} /><Bar dataKey="notSurvived" name="Did not survive" stackId="a" fill={MUTED} radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer>
}

export function ClassSurvivalChart({ rows, rate = false }: { rows: Passenger[]; rate?: boolean }) {
  const data = summarizeBy(rows, (row) => `Class ${row.pclass}`).sort((a, b) => a.label.localeCompare(b.label))
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} unit={rate ? '%' : ''} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => rate ? [`${value}%`, 'Survival rate'] : [value, 'Passengers']} /><Bar dataKey={rate ? 'rate' : 'total'} fill={ACCENT} radius={[5, 5, 0, 0]} barSize={38} /></BarChart></ResponsiveContainer>
}

export function EmbarkationChart({ rows }: { rows: Passenger[] }) {
  const data = summarizeBy(rows, (row) => townName[row.embarked])
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value, name) => [value, name === 'total' ? 'Passengers' : 'Survivors']} /><Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: 10 }} /><Bar dataKey="total" name="Passengers" fill={MUTED} radius={[4, 4, 0, 0]} barSize={24} /><Bar dataKey="survived" name="Survivors" fill={ACCENT} radius={[4, 4, 0, 0]} barSize={24} /></BarChart></ResponsiveContainer>
}

export function EmbarkationRateChart({ rows }: { rows: Passenger[] }) {
  const data = summarizeBy(rows, (row) => townName[row.embarked])
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} unit="%" /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [`${value}%`, 'Survival rate']} /><Bar dataKey="rate" fill={ACCENT} radius={[5, 5, 0, 0]} barSize={32} /></BarChart></ResponsiveContainer>
}

export function AgeOutcomeChart({ rows }: { rows: Passenger[] }) {
  const bands = Array.from({ length: 8 }, (_, index) => ({ range: `${index * 10}–${index * 10 + 9}`, survived: 0, notSurvived: 0 }))
  rows.forEach((row) => {
    const band = bands[Math.min(Math.floor(row.age / 10), bands.length - 1)]
    if (row.survived) band.survived += 1
    else band.notSurvived += 1
  })
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={bands} margin={{ top: 10, right: 8, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="range" {...axis} /><YAxis {...axis} /><Tooltip contentStyle={TOOLTIP_STYLE} /><Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: 10 }} /><Bar dataKey="survived" name="Survived" stackId="age" fill={ACCENT} radius={[3, 3, 0, 0]} /><Bar dataKey="notSurvived" name="Did not survive" stackId="age" fill={MUTED} radius={[3, 3, 0, 0]} /></BarChart></ResponsiveContainer>
}

export function AgeHistogram({ rows, mean, median }: { rows: Passenger[]; mean?: number; median?: number }) {
  const data = ageHistogram(rows)
  return <ResponsiveContainer width="100%" height="100%"><ComposedChart data={data} margin={{ top: 14, right: 10, left: -22, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="range" {...axis} /><YAxis {...axis} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [value, 'Passengers']} /><Bar dataKey="count" fill={ACCENT} fillOpacity={0.82} radius={[4, 4, 0, 0]} barSize={30} />{mean !== undefined && <ReferenceLine x={`${Math.floor(mean / 10) * 10}–${Math.floor(mean / 10) * 10 + 9}`} stroke={ACCENT} strokeDasharray="4 4" label={{ value: 'Mean', position: 'insideTopRight', fill: ACCENT, fontSize: 10 }} />}{median !== undefined && <ReferenceLine x={`${Math.floor(median / 10) * 10}–${Math.floor(median / 10) * 10 + 9}`} stroke={MUTED} strokeDasharray="4 4" label={{ value: 'Median', position: 'insideTopLeft', fill: MUTED, fontSize: 10 }} />}</ComposedChart></ResponsiveContainer>
}

export function FamilySizeChart({ rows }: { rows: Passenger[] }) {
  const data = summarizeBy(rows, (row) => `${row.familySize} ${row.familySize === 1 ? 'member' : 'members'}`).sort((a, b) => Number.parseInt(a.label) - Number.parseInt(b.label))
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value) => [value, 'Survivors in sample']} /><Bar dataKey="survived" fill={ACCENT} radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer>
}

export function FareByClassChart({ rows }: { rows: Passenger[] }) {
  const data = [1, 2, 3].map((pclass) => {
    const fares = rows.filter((row) => row.pclass === pclass).map((row) => row.fare).sort((a, b) => a - b)
    const median = fares[Math.floor(fares.length / 2)] ?? 0
    const low = fares[0] ?? 0
    const high = fares[fares.length - 1] ?? 0
    return { label: `Class ${pclass}`, median, spread: [median - low, high - median], low, high }
  })
  return <ResponsiveContainer width="100%" height="100%"><BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}><CartesianGrid stroke={GRID} vertical={false} /><XAxis dataKey="label" {...axis} /><YAxis {...axis} tickFormatter={(value) => `$${value}`} /><Tooltip contentStyle={TOOLTIP_STYLE} formatter={(value, name) => [`$${Number(value).toFixed(2)}`, name]} /><Bar dataKey="median" name="Median fare" fill={ACCENT} radius={[4, 4, 0, 0]} barSize={30}><ErrorBar dataKey="spread" width={5} stroke={MUTED} strokeWidth={1.5} /></Bar></BarChart></ResponsiveContainer>
}

export function ModelPlaceholderChart() {
  return <div className="model-placeholder"><div className="model-placeholder-grid"><span>Accuracy</span><span>Precision</span><span>Recall</span><span>F1-score</span></div><div className="model-placeholder-line" /><p>Model evaluation results were not included in the provided project files.</p></div>
}
