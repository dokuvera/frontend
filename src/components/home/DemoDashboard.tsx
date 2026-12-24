import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  FileText,
  Radio,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
import { SectionLabel } from "@/components/common/Reveal";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type TrendPoint = { time: string; processed: number; validated: number };
type DocumentType = { name: string; value: number };
type Approval = { status: "approved" | "review" | "attention"; value: number };
type ActivityItem = { id: number; time: string; message: string };

type MetricCardProps = {
  label: string;
  value: string;
  detail: string;
  change: number;
  icon: ComponentType<{ className?: string }> | LucideIcon;
};

const numberFormatter = new Intl.NumberFormat("en-US");

const initialTrend: TrendPoint[] = [
  { time: "09:00", processed: 86, validated: 64 },
  { time: "09:05", processed: 102, validated: 71 },
  { time: "09:10", processed: 94, validated: 78 },
  { time: "09:15", processed: 118, validated: 86 },
  { time: "09:20", processed: 127, validated: 92 },
  { time: "09:25", processed: 113, validated: 88 },
  { time: "09:30", processed: 139, validated: 103 },
  { time: "09:35", processed: 148, validated: 112 },
  { time: "09:40", processed: 132, validated: 101 },
  { time: "09:45", processed: 156, validated: 119 },
  { time: "09:50", processed: 168, validated: 128 },
  { time: "09:55", processed: 161, validated: 133 },
];

const fallbackTrendPoint: TrendPoint = { time: "09:55", processed: 161, validated: 133 };

const initialTypes: DocumentType[] = [
  { name: "Invoices", value: 428 },
  { name: "Contracts", value: 312 },
  { name: "Forms", value: 276 },
  { name: "Reports", value: 194 },
];

const initialApprovals: Approval[] = [
  { status: "approved", value: 74 },
  { status: "review", value: 19 },
  { status: "attention", value: 7 },
];

const initialActivity: ActivityItem[] = [
  { id: 1, time: "09:55:12", message: "Invoice batch passed validation" },
  { id: 2, time: "09:54:38", message: "12 contracts routed for approval" },
  { id: 3, time: "09:53:51", message: "New reporting workflow activated" },
  { id: 4, time: "09:52:04", message: "Form extraction completed" },
  { id: 5, time: "09:50:27", message: "Review queue reassigned" },
];

const activityMessages = [
  "Invoice batch passed validation",
  "Contracts routed for approval",
  "Document metadata synchronized",
  "Form extraction completed",
  "Review queue reassigned",
  "New reporting workflow activated",
  "Validation rules updated",
] as const;

const trendConfig = {
  processed: { label: "Processed", color: "var(--chart-1)" },
  validated: { label: "Validated", color: "var(--chart-2)" },
} satisfies ChartConfig;

const typeConfig = {
  value: { label: "Documents", color: "var(--chart-1)" },
} satisfies ChartConfig;

const approvalConfig = {
  approved: { label: "Approved", color: "var(--chart-1)" },
  review: { label: "In review", color: "var(--chart-2)" },
  attention: { label: "Needs attention", color: "var(--chart-4)" },
} satisfies ChartConfig;

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clockLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function shortClockLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const cardClass = "min-w-0 border-border bg-secondary/50 text-foreground";
const cardHeaderClass = "gap-1.5 px-5 pb-3 pt-5 sm:p-6";
const cardContentClass = "px-3 pb-5 sm:px-6 sm:pb-6";

function MetricCard({ label, value, detail, change, icon: Icon }: MetricCardProps) {
  const positive = change >= 0;

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-secondary/50 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 sm:gap-3">
        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground sm:text-xs">
          {label}
        </p>
        <Icon className="h-4 w-4 shrink-0 text-primary" />
      </div>
      <p className="mt-3 font-display text-2xl text-foreground tabular-nums sm:mt-4 sm:text-3xl">
        {value}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs">
        {positive ? (
          <ArrowUpRight className="h-3.5 w-3.5 text-primary" />
        ) : (
          <ArrowDownRight className="h-3.5 w-3.5 text-destructive" />
        )}
        <span className={positive ? "text-primary" : "text-destructive"}>
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="text-muted-foreground">{detail}</span>
      </div>
    </div>
  );
}

export function DemoDashboard() {
  const [metrics, setMetrics] = useState({
    documents: 12840,
    accuracy: 98.6,
    workflows: 42,
    turnaround: 12.4,
  });
  const [changes, setChanges] = useState({
    documents: 12.4,
    accuracy: 0.8,
    workflows: 4.2,
    turnaround: -2.1,
  });
  const [trend, setTrend] = useState(initialTrend);
  const [types, setTypes] = useState(initialTypes);
  const [approvals, setApprovals] = useState(initialApprovals);
  const [activity, setActivity] = useState(initialActivity);
  const [updatedAt, setUpdatedAt] = useState("Just now");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMetrics((current) => ({
        documents: current.documents + randomBetween(4, 19),
        accuracy: Math.min(
          99.6,
          Math.max(97.8, Number((current.accuracy + (Math.random() - 0.5) * 0.3).toFixed(1))),
        ),
        workflows: Math.min(60, Math.max(28, current.workflows + randomBetween(-1, 2))),
        turnaround: Math.min(
          15,
          Math.max(9, Number((current.turnaround + (Math.random() - 0.5) * 0.6).toFixed(1))),
        ),
      }));

      setChanges({
        documents: Number((8 + Math.random() * 10).toFixed(1)),
        accuracy: Number((Math.random() * 1.6).toFixed(1)),
        workflows: Number((Math.random() * 8).toFixed(1)),
        turnaround: Number(((Math.random() - 0.7) * 6).toFixed(1)),
      });

      setTrend((points) => {
        const last = points[points.length - 1] ?? fallbackTrendPoint;
        return [
          ...points.slice(1),
          {
            time: shortClockLabel(),
            processed: Math.max(20, last.processed + randomBetween(-12, 26)),
            validated: Math.max(16, last.validated + randomBetween(-9, 21)),
          },
        ];
      });

      setTypes((items) =>
        items.map((item) => ({
          ...item,
          value: item.value + randomBetween(0, 6),
        })),
      );

      setApprovals((items) => {
        const shift = randomBetween(-3, 3);
        const approvedValue = items.find((item) => item.status === "approved")?.value ?? 74;
        const reviewValue = items.find((item) => item.status === "review")?.value ?? 19;
        const approved = Math.min(92, Math.max(60, approvedValue + shift));
        const review = Math.min(30, Math.max(8, reviewValue - Math.floor(shift / 2)));
        return [
          { status: "approved", value: approved },
          { status: "review", value: review },
          { status: "attention", value: Math.max(3, 100 - approved - review) },
        ];
      });

      setActivity((items) =>
        [
          {
            id: Date.now(),
            time: clockLabel(),
            message:
              activityMessages[randomBetween(0, activityMessages.length - 1)] ??
              activityMessages[0],
          },
          ...items,
        ].slice(0, 5),
      );

      setUpdatedAt(shortClockLabel());
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="dashboard" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl min-w-0">
          <SectionLabel>Live operations demo</SectionLabel>
          <h2 className="mt-5 break-words text-[clamp(2rem,8vw,3.75rem)] font-medium uppercase leading-[0.95] tracking-tight">
            Document operations <span className="text-primary">in motion</span>
          </h2>
          <p className="mt-4 text-sm text-muted-foreground sm:text-base">
            A simulated view of processing volume, validation quality and approval activity. Figures
            and charts refresh automatically every few seconds.
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-2 text-xs sm:w-auto sm:gap-3 sm:px-4 sm:text-sm">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <span className="font-medium text-foreground">Live</span>
          <span className="text-muted-foreground">Updated {updatedAt}</span>
          <Radio className="hidden h-4 w-4 text-primary sm:block" />
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Documents processed"
          value={numberFormatter.format(metrics.documents)}
          detail="vs. last hour"
          change={changes.documents}
          icon={FileText}
        />
        <MetricCard
          label="Validation accuracy"
          value={`${metrics.accuracy.toFixed(1)}%`}
          detail="rolling average"
          change={changes.accuracy}
          icon={BadgeCheck}
        />
        <MetricCard
          label="Active workflows"
          value={String(metrics.workflows)}
          detail="running now"
          change={changes.workflows}
          icon={Workflow}
        />
        <MetricCard
          label="Avg. turnaround"
          value={`${metrics.turnaround.toFixed(1)} min`}
          detail="from intake to approval"
          change={changes.turnaround}
          icon={Clock3}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-[1.7fr_1fr]">
        <Card className={cardClass}>
          <CardHeader className={cardHeaderClass}>
            <CardTitle className="font-display text-xl font-medium">
              Processing throughput
            </CardTitle>
            <CardDescription>
              Documents received and validated across the latest intervals
            </CardDescription>
          </CardHeader>
          <CardContent className={`${cardContentClass} sm:pl-8`}>
            <ChartContainer config={trendConfig} className="h-[240px] min-w-0 w-full sm:h-[280px]">
              <AreaChart data={trend} margin={{ left: 0, right: 8, top: 12 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  tickLine={false}
                  axisLine={false}
                  minTickGap={16}
                  interval="preserveStartEnd"
                  tick={{ fontSize: 10 }}
                />
                <YAxis tickLine={false} axisLine={false} width={34} tick={{ fontSize: 10 }} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <ChartLegend
                  content={
                    <ChartLegendContent className="flex-wrap gap-2 text-[10px] sm:text-xs" />
                  }
                />
                <Area
                  dataKey="processed"
                  type="monotone"
                  stroke="var(--color-processed)"
                  fill="var(--color-processed)"
                  fillOpacity={0.22}
                  strokeWidth={2}
                />
                <Area
                  dataKey="validated"
                  type="monotone"
                  stroke="var(--color-validated)"
                  fill="var(--color-validated)"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className={cardClass}>
          <CardHeader className={cardHeaderClass}>
            <CardTitle className="font-display text-xl font-medium">Document mix</CardTitle>
            <CardDescription>Active documents by category</CardDescription>
          </CardHeader>
          <CardContent className={cardContentClass}>
            <ChartContainer config={typeConfig} className="h-[240px] min-w-0 w-full sm:h-[280px]">
              <BarChart data={types} layout="vertical" margin={{ left: 0, right: 12 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 10 }}
                />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={6} fill="var(--color-value)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-2">
        <Card className={cardClass}>
          <CardHeader className={cardHeaderClass}>
            <CardTitle className="font-display text-xl font-medium">Approval status</CardTitle>
            <CardDescription>Current share of documents in the review pipeline</CardDescription>
          </CardHeader>
          <CardContent className={cardContentClass}>
            <ChartContainer
              config={approvalConfig}
              className="h-[230px] min-w-0 w-full sm:h-[260px]"
            >
              <PieChart>
                <Pie
                  data={approvals}
                  dataKey="value"
                  nameKey="status"
                  innerRadius={56}
                  outerRadius={84}
                  paddingAngle={3}
                  stroke="none"
                >
                  {approvals.map((item) => (
                    <Cell key={item.status} fill={`var(--color-${item.status})`} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent nameKey="status" />} />
                <ChartLegend
                  content={
                    <ChartLegendContent
                      nameKey="status"
                      className="flex-wrap gap-2 text-[10px] sm:text-xs"
                    />
                  }
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className={cardClass}>
          <CardHeader className={cardHeaderClass}>
            <CardTitle className="font-display text-xl font-medium">Live activity</CardTitle>
            <CardDescription>Latest events across the workspace</CardDescription>
          </CardHeader>
          <CardContent className={`${cardContentClass} pt-0`}>
            <ul className="divide-y divide-border">
              {activity.map((item) => (
                <li key={item.id} className="flex items-start gap-3 py-3 sm:py-3.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="break-words text-sm text-foreground">{item.message}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <Activity className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
