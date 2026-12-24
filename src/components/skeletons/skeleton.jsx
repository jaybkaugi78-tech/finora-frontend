
import "./skeleton.css";

export function Skeleton({
  width,
  height,
  radius,
  variant = "text",
  className = "",
  style = {},
}) {
  return (
    <div
      className={`skeleton skeleton-${variant} ${className}`}
      style={{
        width,
        height,
        borderRadius: radius,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ width = "100%", height = "12px" }) {
  return <Skeleton width={width} height={height} variant="text" />;
}

export function SkeletonCircle({ size = "42px" }) {
  return (
    <Skeleton
      width={size}
      height={size}
      variant="circle"
    />
  );
}

export function SkeletonCard({ height = "130px", className = "" }) {
  return (
    <div className={`skeleton-card ${className}`}>
      <SkeletonText width="45%" />
      <SkeletonText width="70%" height="24px" />
      <SkeletonText width="55%" height="10px" />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="skeleton-row">
      <SkeletonCircle size="42px" />

      <div className="skeleton-row-content">
        <SkeletonText width="45%" />
        <SkeletonText width="70%" height="9px" />
      </div>

      <SkeletonText width="65px" height="14px" />
    </div>
  );
}

export function SkeletonProgress() {
  return (
    <div className="skeleton-progress">
      <SkeletonText width="40%" />
      <Skeleton height="8px" variant="bar" />
    </div>
  );
}

export default Skeleton;
