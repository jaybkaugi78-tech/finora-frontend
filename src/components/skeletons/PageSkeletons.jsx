import {
  Skeleton,
  SkeletonText,
  SkeletonCircle,
  SkeletonCard,
  SkeletonRow,
  SkeletonProgress,
} from "./skeleton";

function PageFrame({ children, className = "" }) {
  return (
    <div className={`page-content ${className}`} role="status" aria-label="Loading page">
      <span className="sr-only">Loading page content...</span>
      {children}
    </div>
  );
}

function Heading({ action = true }) {
  return (
    <section className="page-heading">
      <div style={{ flex: 1 }}>
        <SkeletonText width="120px" />
        <div style={{ marginTop: 12 }}><SkeletonText width="210px" height="27px" /></div>
        <div style={{ marginTop: 10 }}><SkeletonText width="165px" /></div>
      </div>
      {action && <Skeleton width="145px" height="42px" radius="10px" />}
    </section>
  );
}

export function TransactionsSkeleton() {
  return (
    <PageFrame>
      <Heading />
      <div className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard />
      </div>
      <section className="panel" style={{ marginTop: 22 }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
          <Skeleton width="min(280px, 100%)" height="42px" />
          <Skeleton width="130px" height="42px" />
          <Skeleton width="150px" height="42px" />
        </div>
        <SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow />
      </section>
    </PageFrame>
  );
}

export function BudgetsSkeleton() {
  return (
    <PageFrame>
      <Heading />
      <section className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard />
      </section>
      <section className="panel" style={{ marginTop: 22 }}>
        <SkeletonText width="170px" height="22px" />
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginTop: 20 }}>
          <Skeleton width="90px" height="34px" />
          <Skeleton width="120px" height="34px" />
        </div>
        <SkeletonProgress /><SkeletonProgress /><SkeletonProgress /><SkeletonProgress />
      </section>
    </PageFrame>
  );
}

export function GoalsSkeleton() {
  return (
    <PageFrame>
      <Heading />
      <section className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard />
      </section>
      <section className="dashboard-overview-grid" style={{ marginTop: 22 }}>
        <article className="panel">
          <SkeletonText width="145px" height="22px" />
          <SkeletonProgress /><SkeletonProgress /><SkeletonProgress />
        </article>
        <article className="panel">
          <SkeletonText width="125px" height="22px" />
          <SkeletonRow /><SkeletonRow /><SkeletonRow />
        </article>
      </section>
    </PageFrame>
  );
}

export function BillsSkeleton() {
  return (
    <PageFrame>
      <Heading />
      <section className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard />
      </section>
      <section className="panel" style={{ marginTop: 22 }}>
        <SkeletonText width="150px" height="22px" />
        <SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow />
      </section>
    </PageFrame>
  );
}

export function AccountsSkeleton() {
  return (
    <PageFrame>
      <Heading />
      <section className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard />
      </section>
      <section className="panel" style={{ marginTop: 22 }}>
        <SkeletonText width="160px" height="22px" />
        <SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow />
      </section>
    </PageFrame>
  );
}

export function AnalyticsSkeleton() {
  return (
    <PageFrame>
      <Heading action={false} />
      <section className="stats-grid">
        <SkeletonCard /><SkeletonCard /><SkeletonCard /><SkeletonCard />
      </section>
      <section className="dashboard-overview-grid" style={{ marginTop: 22 }}>
        <article className="panel">
          <SkeletonText width="170px" height="22px" />
          <Skeleton height="230px" width="100%" radius="12px" />
        </article>
        <article className="panel">
          <SkeletonText width="145px" height="22px" />
          <Skeleton height="230px" width="100%" radius="12px" />
        </article>
      </section>
      <section className="panel" style={{ marginTop: 22 }}>
        <SkeletonText width="130px" height="22px" />
        <SkeletonRow /><SkeletonRow /><SkeletonRow />
      </section>
    </PageFrame>
  );
}

export function NotificationsSkeleton() {
  return (
    <PageFrame>
      <Heading action={false} />
      <section className="panel">
        <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
          <Skeleton width="75px" height="34px" />
          <Skeleton width="90px" height="34px" />
          <Skeleton width="90px" height="34px" />
        </div>
        <SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow /><SkeletonRow />
      </section>
    </PageFrame>
  );
}

export function SettingsSkeleton() {
  return (
    <PageFrame>
      <Heading action={false} />
      <section className="panel" style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 22 }}>
          <SkeletonCircle size="54px" />
          <div style={{ flex: 1 }}>
            <SkeletonText width="160px" height="17px" />
            <div style={{ marginTop: 9 }}><SkeletonText width="210px" /></div>
          </div>
        </div>
        <SkeletonText width="100px" />
        <Skeleton width="100%" height="44px" />
        <SkeletonText width="100px" />
        <Skeleton width="100%" height="44px" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
          <Skeleton height="44px" /><Skeleton height="44px" />
        </div>
      </section>
      <section className="panel">
        <SkeletonText width="160px" height="20px" />
        <Skeleton width="100%" height="44px" />
        <Skeleton width="100%" height="44px" />
        <Skeleton width="145px" height="42px" />
      </section>
    </PageFrame>
  );
}

export function AddTransactionSkeleton() {
  return (
    <PageFrame className="narrow-page">
      <Heading action={false} />
      <section className="panel">
        <SkeletonText width="130px" height="20px" />
        <div style={{ display: "flex", gap: 10 }}>
          <Skeleton height="42px" width="50%" />
          <Skeleton height="42px" width="50%" />
        </div>
        <SkeletonText width="75px" />
        <Skeleton height="46px" width="100%" />
        <SkeletonText width="90px" />
        <Skeleton height="46px" width="100%" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
          <Skeleton height="46px" /><Skeleton height="46px" />
        </div>
        <SkeletonText width="100px" />
        <Skeleton height="90px" width="100%" />
        <Skeleton width="155px" height="44px" />
      </section>
    </PageFrame>
  );
}
