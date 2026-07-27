export default function Loading() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px" }}>
      <h2 style={{ color: "#aaa" }}>Loading Task Board...</h2>
      
      {/* Search Bar Skeleton */}
      <div
        style={{
          height: "40px",
          backgroundColor: "#eee",
          borderRadius: "6px",
          marginBottom: "20px",
        }}
      />

      {/* Task List Skeleton */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ height: "45px", backgroundColor: "#f5f5f5", borderRadius: "5px" }} />
        <div style={{ height: "45px", backgroundColor: "#f5f5f5", borderRadius: "5px" }} />
        <div style={{ height: "45px", backgroundColor: "#f5f5f5", borderRadius: "5px" }} />
      </div>
    </div>
  );
}