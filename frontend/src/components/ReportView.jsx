import ReportHeader  from "./ReportHeader.jsx";
import MetricsGrid   from "./MetricsGrid.jsx";
import SeoChecklist  from "./SeoChecklist.jsx";
import RawJson       from "./RawJson.jsx";
import SkeletonReport from "./SkeletonReport.jsx";

export default function ReportView({ state }) {
  if (state.status === "idle")    return null;
  if (state.status === "loading") return <SkeletonReport />;
  if (state.status === "error")   return null;

  const { report } = state;
  if (!report) return null;

  return (
    <div style={{ animation: "fadeInUp 0.5s ease" }}>
      <ReportHeader data={report} />
      <MetricsGrid  data={report} />
      <SeoChecklist data={report} />
      <RawJson      data={report} />
    </div>
  );
}
