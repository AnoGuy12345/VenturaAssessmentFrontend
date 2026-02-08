import React, { useState, useMemo, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  Home as HomeIcon,
  ChevronLeft,
  Download,
  Clock,
  AlertCircle,
  Calendar,
  CheckCircle2,
  XCircle,
  Bell,
} from "lucide-react";
import Timeline from "../components/ipo/Timeline";
import IPOStats from "../components/ipo/IPOStats";
import SuccessModal from "../components/ui/SuccessModal";
import { getIPOById } from "../data/mockData";
import type { TimelineStep, TimelineStatus } from "../types";

interface PageProps {
  showToast?: (msg: string, type: "success" | "error") => void;
}

const Skeleton = ({ className }: { className?: string }) => (
  <div className={`animate-pulse bg-gray-200 rounded-md ${className}`} />
);

const IPODetailsPage: React.FC<PageProps> = ({ showToast }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [id]);

  const rawIpo = getIPOById(Number(id));

  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  const { processedIpo, ipoStatus } = useMemo(() => {
    if (!rawIpo) return { processedIpo: null, ipoStatus: null };

    const now = new Date();
    let marketState: "TBA" | "UPCOMING" | "OPEN" | "CLOSED" = "TBA";
    let daysToOpen = 0;

    if (rawIpo.openDate && rawIpo.closeDate) {
      const open = new Date(rawIpo.openDate);
      const close = new Date(rawIpo.closeDate);

      if (now < open) {
        marketState = "UPCOMING";
        const diffTime = open.getTime() - now.getTime();
        daysToOpen = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      } else if (now >= open && now <= close) {
        marketState = "OPEN";
      } else {
        marketState = "CLOSED";
      }
    }

    let actionBtn: { label: string; disabled: boolean; color: string };
    const userStatus = rawIpo.userStatus || "none";

    if (userStatus === "allotted") {
      actionBtn = {
        label: "Allotted",
        disabled: true,
        color: "bg-green-100 text-green-700 border border-green-200",
      };
    } else if (userStatus === "refunded" || userStatus === "not_allotted") {
      actionBtn = {
        label: "Refunded",
        disabled: true,
        color: "bg-orange-100 text-orange-700 border border-orange-200",
      };
    } else if (userStatus === "applied") {
      actionBtn = {
        label: "Applied",
        disabled: true,
        color: "bg-indigo-50 text-indigo-700 border border-indigo-200",
      };
    } else {
      switch (marketState) {
        case "OPEN":
          actionBtn = {
            label: "Apply Now",
            disabled: false,
            color:
              "bg-indigo-900 text-white hover:bg-indigo-800 shadow-lg shadow-indigo-200",
          };
          break;
        case "UPCOMING":
          actionBtn = {
            label: "Pre-Apply",
            disabled: false,
            color: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md",
          };
          break;
        case "TBA":
          actionBtn = {
            label: "Notify Me",
            disabled: false,
            color:
              "bg-white text-indigo-900 border border-indigo-200 hover:bg-indigo-50",
          };
          break;
        case "CLOSED":
          actionBtn = {
            label: "Closed",
            disabled: true,
            color: "bg-gray-100 text-gray-400 border border-gray-200",
          };
          break;
      }
    }

    const dynamicTimeline: TimelineStep[] = rawIpo.timeline.map((step) => {
      let stepDate: Date | null = null;
      const label = step.label.toLowerCase();

      if (label.includes("start") || label.includes("bidding starts")) {
        stepDate = rawIpo.openDate ? new Date(rawIpo.openDate) : null;
      } else if (label.includes("end") || label.includes("bidding ends")) {
        stepDate = rawIpo.closeDate ? new Date(rawIpo.closeDate) : null;
      } else if (label.includes("allot")) {
        stepDate = rawIpo.allotmentDate ? new Date(rawIpo.allotmentDate) : null;
      } else if (label.includes("refund")) {
        stepDate = rawIpo.refundDate ? new Date(rawIpo.refundDate) : null;
      } else if (label.includes("demat")) {
        stepDate = rawIpo.dematDate ? new Date(rawIpo.dematDate) : null;
      } else if (label.includes("list")) {
        stepDate = rawIpo.listingDate ? new Date(rawIpo.listingDate) : null;
      }

      let status: TimelineStatus = "upcoming";

      if (stepDate) {
        const stepEndOfDay = new Date(stepDate);
        stepEndOfDay.setHours(23, 59, 59, 999);

        if (now > stepEndOfDay) {
          status = "completed";
        } else if (now.toDateString() === stepDate.toDateString()) {
          status = "current";
        } else if (now < stepDate) {
          status = "upcoming";
        }
      }

      return { ...step, status };
    });

    const hasCurrentStep = dynamicTimeline.some((s) => s.status === "current");
    if (!hasCurrentStep && marketState === "OPEN") {
      const endStepIndex = dynamicTimeline.findIndex(
        (s) =>
          s.label.toLowerCase().includes("end") ||
          s.label.toLowerCase().includes("bidding ends"),
      );
      if (endStepIndex !== -1) {
        dynamicTimeline[endStepIndex].status = "current";
      }
    }

    return {
      processedIpo: { ...rawIpo, timeline: dynamicTimeline },
      ipoStatus: { marketState, actionBtn, daysToOpen },
    };
  }, [rawIpo]);

  const handleMainAction = () => {
    if (ipoStatus?.actionBtn.label === "Notify Me") {
      if (showToast)
        showToast("We'll notify you when dates are announced!", "success");
    } else if (ipoStatus?.actionBtn.label === "Pre-Apply") {
      if (showToast)
        showToast(
          "Pre-application registered. Order will be placed when market opens.",
          "success",
        );
    } else if (ipoStatus?.actionBtn.label === "Apply Now") {
      setIsApplyModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setIsApplyModalOpen(false);
    if (showToast) showToast("Application submitted successfully!", "success");
  };

  const getUserStatusBadge = () => {
    if (!processedIpo) return null;
    switch (processedIpo.userStatus) {
      case "allotted":
        return (
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> Allotted
          </span>
        );
      case "refunded":
      case "not_allotted":
        return (
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <XCircle className="w-3 h-3" /> Refund Initiated
          </span>
        );
      case "applied":
        return (
          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <Clock className="w-3 h-3" /> Applied
          </span>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 min-h-screen pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-2 mb-6 items-center">
            <Skeleton className="h-4 w-16" />
            <ChevronRight className="w-4 h-4 text-gray-300" />
            <Skeleton className="h-4 w-24" />
            <ChevronRight className="w-4 h-4 text-gray-300" />
            <Skeleton className="h-4 w-32" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <Skeleton className="w-16 h-16 rounded-xl shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="flex gap-3">
                      <Skeleton className="h-8 w-48" />
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </div>
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto mt-2 md:mt-0">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <Skeleton className="h-12 w-40 rounded-xl" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-white p-4 rounded-xl border border-gray-200 space-y-3"
                  >
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200">
                <Skeleton className="h-6 w-32 mb-6" />
                <div className="space-y-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <Skeleton className="w-3 h-3 rounded-full" />
                        {i !== 5 && <Skeleton className="w-0.5 h-full mt-2" />}
                      </div>
                      <div className="space-y-2 flex-1 pb-6">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-3 w-1/6" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 space-y-4">
                <Skeleton className="h-6 w-48" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:col-span-3">
              <div className="rounded-2xl p-6 bg-white border border-gray-200 h-64 space-y-6">
                <Skeleton className="h-6 w-32" />
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                  <Skeleton className="h-16 w-full rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!processedIpo || !ipoStatus) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            IPO Not Found
          </h2>
          <p className="text-gray-500 mb-6">
            The IPO you're looking for doesn't exist.
          </p>
          <Link
            to="/ipos"
            className="text-indigo-600 hover:text-indigo-800 font-semibold"
          >
            ← Back to IPO List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-12 animate-fade-in">
      <SuccessModal
        isOpen={isApplyModalOpen}
        onClose={handleModalClose}
        company={processedIpo.company}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6 font-medium">
          <Link
            to="/"
            className="hover:text-indigo-700 transition-colors flex items-center gap-1"
          >
            <HomeIcon className="w-4 h-4" /> Home
          </Link>
          <ChevronRight className="w-4 h-4 text-gray-300" />
          <span className="text-gray-900 truncate max-w-37.5">
            {processedIpo.company}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-4 w-full md:w-auto">
                <button
                  onClick={() => navigate(-1)}
                  className="lg:hidden p-2 -ml-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <div
                  className={`w-16 h-16 rounded-xl border border-gray-100 ${processedIpo.logoBg} flex items-center justify-center shadow-sm shrink-0`}
                >
                  {processedIpo.logo}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {processedIpo.company}
                    </h1>
                    {processedIpo.userStatus &&
                    processedIpo.userStatus !== "none" ? (
                      getUserStatusBadge()
                    ) : ipoStatus.marketState === "OPEN" ? (
                      <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-bold border border-green-200 flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />{" "}
                        Live Now
                      </span>
                    ) : ipoStatus.marketState === "UPCOMING" ? (
                      <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold border border-yellow-200">
                        Opens in {ipoStatus.daysToOpen}{" "}
                        {ipoStatus.daysToOpen === 1 ? "Day" : "Days"}
                      </span>
                    ) : ipoStatus.marketState === "TBA" ? (
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold border border-gray-200">
                        TBA
                      </span>
                    ) : (
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold border border-gray-200">
                        Closed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 font-medium">
                    Main Board IPO • {processedIpo.symbol}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto mt-2 md:mt-0">
                <button
                  className="p-3 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600 transition-all active:scale-95"
                  aria-label="Download prospectus"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={handleMainAction}
                  disabled={ipoStatus.actionBtn.disabled}
                  className={`
                    flex-1 md:flex-none px-8 py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 min-w-40
                    ${ipoStatus.actionBtn.color}
                    ${ipoStatus.actionBtn.disabled ? "cursor-not-allowed active:scale-100 shadow-none" : ""}
                  `}
                >
                  {ipoStatus.actionBtn.label === "Notify Me" && (
                    <Bell className="w-4 h-4" />
                  )}
                  {ipoStatus.actionBtn.label === "Allotted" && (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                  {ipoStatus.actionBtn.label === "Refunded" && (
                    <XCircle className="w-5 h-5" />
                  )}
                  {ipoStatus.actionBtn.label}
                </button>
              </div>
            </div>

            <IPOStats details={processedIpo.details} />
            {processedIpo.timeline.length > 0 && (
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
                <Timeline steps={processedIpo.timeline} />
              </div>
            )}

            {/* About Section */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                About {processedIpo.company}
              </h3>
              <div className="prose prose-sm text-gray-600 max-w-none leading-relaxed">
                <p className={isDescriptionExpanded ? "" : "line-clamp-3"}>
                  {processedIpo.fullDescription}
                </p>
                {processedIpo.fullDescription.length > 150 && (
                  <button
                    onClick={() =>
                      setIsDescriptionExpanded(!isDescriptionExpanded)
                    }
                    className="mt-2 text-indigo-600 font-semibold hover:text-indigo-800 text-sm focus:outline-none flex items-center gap-1 transition-colors"
                  >
                    {isDescriptionExpanded ? "Read less" : "Read more"}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="hidden lg:block lg:col-span-3 space-y-6">
            <div
              className={`rounded-2xl p-6 text-white shadow-lg relative overflow-hidden transition-colors duration-300
              ${ipoStatus.marketState === "OPEN" ? "bg-indigo-900" : "bg-gray-800"}
            `}
            >
              <div className="absolute top-0 right-0 opacity-10">
                <svg width="120" height="120" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="white" />
                </svg>
              </div>
              <h4 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10">
                <Clock className="w-5 h-5 text-indigo-200" /> Issue Dates
              </h4>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-indigo-200">Opens</span>
                  <span className="font-semibold">
                    {processedIpo.openDate
                      ? new Date(processedIpo.openDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "TBA"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-sm border-b border-white/10 pb-4">
                  <span className="text-indigo-200">Closes</span>
                  <span className="font-semibold">
                    {processedIpo.closeDate
                      ? new Date(processedIpo.closeDate).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          },
                        )
                      : "TBA"}
                  </span>
                </div>
                {ipoStatus.marketState === "OPEN" && (
                  <div className="bg-indigo-800/80 backdrop-blur-sm p-3 rounded-lg text-xs flex gap-2 items-start text-indigo-100">
                    <AlertCircle className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>
                      Market open. UPI mandate must be accepted before 5 PM.
                    </span>
                  </div>
                )}
                {ipoStatus.marketState === "UPCOMING" && (
                  <div className="bg-gray-700/50 backdrop-blur-sm p-3 rounded-lg text-xs flex gap-2 items-start text-gray-200">
                    <Calendar className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                    <span>
                      Pre-Apply available. Order places automatically when
                      market opens.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPODetailsPage;
