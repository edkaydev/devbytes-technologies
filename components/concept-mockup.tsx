import type { ConceptMock } from "@/lib/site";

function MockFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mock-frame" aria-hidden="true">
      <div className="mock-bar">
        <span className="mock-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-label">{label}</span>
      </div>
      <div className="mock-body">{children}</div>
    </div>
  );
}

function AcquisitionMock() {
  return (
    <MockFrame label="Acquisition system">
      <div className="mock-steps">
        <span>Campaign</span>
        <i aria-hidden="true">→</i>
        <span>Landing page</span>
        <i aria-hidden="true">→</i>
        <span>Enquiry</span>
      </div>
      <div className="mock-funnel">
        <div className="mock-funnel-row">
          <span>Awareness</span>
          <i style={{ width: "100%" }} />
        </div>
        <div className="mock-funnel-row">
          <span>Interest</span>
          <i style={{ width: "74%" }} />
        </div>
        <div className="mock-funnel-row">
          <span>Enquiry</span>
          <i style={{ width: "50%" }} />
        </div>
      </div>
      <div className="mock-accent-row">
        <span>Follow-up queued</span>
        <span className="mock-badge">Next step clear</span>
      </div>
    </MockFrame>
  );
}

function CrmMock() {
  return (
    <MockFrame label="Lead pipeline">
      <div className="mock-columns">
        <div className="mock-column">
          <span className="mock-column-title">New</span>
          <div className="mock-tile">
            <strong>New enquiry</strong>
            <span>Source captured</span>
          </div>
        </div>
        <div className="mock-column">
          <span className="mock-column-title">Contacted</span>
          <div className="mock-tile">
            <strong>Follow-up due</strong>
            <span>Assigned to team</span>
          </div>
        </div>
        <div className="mock-column">
          <span className="mock-column-title">Qualified</span>
          <div className="mock-tile mock-tile-accent">
            <strong>Ready to proceed</strong>
            <span>Details in one place</span>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

function PlatformMock() {
  return (
    <MockFrame label="Business platform">
      <div className="mock-app">
        <div className="mock-sidebar">
          <span className="mock-sidebar-item mock-sidebar-active">Overview</span>
          <span className="mock-sidebar-item">Customers</span>
          <span className="mock-sidebar-item">Bookings</span>
          <span className="mock-sidebar-item">Reports</span>
        </div>
        <div className="mock-main">
          <div className="mock-kpis">
            <div>
              <span>Today</span>
              <strong>Work in one view</strong>
            </div>
            <div>
              <span>Team</span>
              <strong>Tasks assigned</strong>
            </div>
          </div>
          <div className="mock-table">
            <div className="mock-table-row mock-table-head">
              <span>Customer</span>
              <span>Status</span>
              <span>Owner</span>
            </div>
            <div className="mock-table-row">
              <span>Enquiry</span>
              <span>In progress</span>
              <span>Team</span>
            </div>
            <div className="mock-table-row">
              <span>Booking</span>
              <span className="mock-badge">Confirmed</span>
              <span>Team</span>
            </div>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

function BookingMock() {
  return (
    <MockFrame label="Reservations">
      <div className="mock-calendar">
        <div className="mock-calendar-head">
          <span>Select a time</span>
          <span className="mock-badge">Available</span>
        </div>
        <div className="mock-days">
          {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
            <span key={`${day}-${index}`} className={index === 3 ? "mock-day mock-day-active" : "mock-day"}>
              {day}
            </span>
          ))}
        </div>
        <div className="mock-times">
          <span>09:00</span>
          <span className="mock-time-active">11:30</span>
          <span>14:00</span>
          <span>16:30</span>
        </div>
      </div>
      <div className="mock-accent-row">
        <span>Customer details captured</span>
        <span className="mock-badge">Reminder queued</span>
      </div>
    </MockFrame>
  );
}

function AssistantMock() {
  return (
    <MockFrame label="AI assistant">
      <div className="mock-chat">
        <div className="mock-bubble mock-bubble-user">Do you have availability this week?</div>
        <div className="mock-bubble mock-bubble-assistant">
          Yes — I can help with that. Which day works best for you?
        </div>
        <div className="mock-chips">
          <span>Check availability</span>
          <span>Hand over to team</span>
        </div>
      </div>
      <div className="mock-accent-row">
        <span>Common questions handled</span>
        <span className="mock-badge">Team notified</span>
      </div>
    </MockFrame>
  );
}

function WorkflowMock() {
  return (
    <MockFrame label="Workflow">
      <div className="mock-flow">
        <div className="mock-flow-node">
          <span>Trigger</span>
          <strong>New enquiry</strong>
        </div>
        <span className="mock-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="mock-flow-node">
          <span>Action</span>
          <strong>Send reply</strong>
        </div>
        <span className="mock-flow-arrow" aria-hidden="true">
          →
        </span>
        <div className="mock-flow-node mock-flow-node-accent">
          <span>Action</span>
          <strong>Assign &amp; log</strong>
        </div>
      </div>
      <div className="mock-accent-row">
        <span>Repetitive steps connected</span>
        <span className="mock-badge">Runs automatically</span>
      </div>
    </MockFrame>
  );
}

export default function ConceptMockup({ id }: { id: ConceptMock }) {
  switch (id) {
    case "acquisition":
      return <AcquisitionMock />;
    case "crm":
      return <CrmMock />;
    case "platform":
      return <PlatformMock />;
    case "booking":
      return <BookingMock />;
    case "assistant":
      return <AssistantMock />;
    case "workflow":
      return <WorkflowMock />;
  }
}
